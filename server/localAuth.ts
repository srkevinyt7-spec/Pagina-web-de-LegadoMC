import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { jwtVerify, SignJWT } from "jose";
import { ENV } from "./_core/env";

const scrypt = promisify(scryptCallback);
export const LOCAL_AUTH_COOKIE = "legadomc-local-session";
export const LOCAL_SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

type LocalSession = { accountId: number };

function secretKey() {
  return new TextEncoder().encode(ENV.cookieSecret);
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derived = (await scrypt(password, salt, 64)) as Buffer;
  return `${salt}:${derived.toString("hex")}`;
}

export async function verifyPassword(password: string, savedHash: string) {
  const [salt, stored] = savedHash.split(":");
  if (!salt || !stored) return false;
  const derived = (await scrypt(password, salt, 64)) as Buffer;
  const storedBuffer = Buffer.from(stored, "hex");
  return storedBuffer.length === derived.length && timingSafeEqual(storedBuffer, derived);
}

export async function createLocalSession(accountId: number) {
  return new SignJWT({ accountId })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime(Math.floor((Date.now() + LOCAL_SESSION_TTL_MS) / 1000))
    .sign(secretKey());
}

export async function verifyLocalSession(cookieValue?: string | null): Promise<LocalSession | null> {
  if (!cookieValue) return null;
  try {
    const { payload } = await jwtVerify(cookieValue, secretKey(), { algorithms: ["HS256"] });
    const accountId = payload.accountId;
    return typeof accountId === "number" && Number.isInteger(accountId) && accountId > 0 ? { accountId } : null;
  } catch {
    return null;
  }
}

export function readCookie(cookieHeader: string | undefined, name: string) {
  if (!cookieHeader) return undefined;
  return cookieHeader.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${name}=`))?.slice(name.length + 1);
}
