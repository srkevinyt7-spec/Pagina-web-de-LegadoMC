import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { User } from "../../drizzle/schema";
import type { LocalAccount } from "../../drizzle/schema";
import { getLocalAccountById } from "../db";
import { LOCAL_AUTH_COOKIE, readCookie, verifyLocalSession } from "../localAuth";
import { sdk } from "./sdk";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
  localAccount: LocalAccount | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: User | null = null;
  let localAccount: LocalAccount | null = null;

  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch (error) {
    // Authentication is optional for public procedures.
    user = null;
  }

  try {
    const session = await verifyLocalSession(readCookie(opts.req.headers.cookie, LOCAL_AUTH_COOKIE));
    if (session) {
      const account = await getLocalAccountById(session.accountId);
      localAccount = account?.isActive ? account : null;
    }
  } catch (error) {
    localAccount = null;
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
    localAccount,
  };
}
