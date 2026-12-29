import { useEffect, useState } from "react";

// Cuentas locales para el modo estatico (GitHub Pages).
// GitHub Pages no tiene base de datos, asi que en esta version la cuenta
// se guarda SOLO en este navegador (localStorage): registro, login,
// perfil, foto, Me gusta y comentarios funcionan en este dispositivo.
// Nunca conceden permisos de administracion: el panel del staff sigue
// requiriendo el servidor real. La contrasena se guarda con hash SHA-256
// + sal aleatoria, nunca en texto plano.
export type LocalUser = {
  username: string;
  email: string;
  role: "miembro";
  authProvider: "local";
  bio: string;
  avatarUrl: string | null;
  createdAt: string;
};

type StoredUser = LocalUser & { salt: string; passwordHash: string };

const USERS_KEY = "legadomc-local-users";
const SESSION_KEY = "legadomc-local-session-email";
const INTERACTIONS_KEY = "legadomc-local-interactions";
const AUTH_EVENT = "legadomc-local-auth-changed";

function readUsers(): Record<string, StoredUser> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "{}") as Record<string, StoredUser>;
  } catch {
    return {};
  }
}

function writeUsers(users: Record<string, StoredUser>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function notify() {
  window.dispatchEvent(new Event(AUTH_EVENT));
}

function randomSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(salt: string, password: string) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function publicUser(user: StoredUser): LocalUser {
  return {
    username: user.username,
    email: user.email,
    role: "miembro",
    authProvider: "local",
    bio: user.bio,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt,
  };
}

export function getLocalSessionUser(): LocalUser | null {
  try {
    const email = localStorage.getItem(SESSION_KEY);
    if (!email) return null;
    const user = readUsers()[email];
    return user ? publicUser(user) : null;
  } catch {
    return null;
  }
}

export function useLocalUser(): LocalUser | null {
  const [user, setUser] = useState<LocalUser | null>(() => getLocalSessionUser());
  useEffect(() => {
    const sync = () => setUser(getLocalSessionUser());
    sync();
    window.addEventListener(AUTH_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(AUTH_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return user;
}

export async function registerLocalAccount(input: { username: string; email: string; password: string }): Promise<LocalUser> {
  const username = input.username.trim();
  const email = input.email.trim().toLowerCase();
  if (username.length < 3) throw new Error("El usuario necesita al menos 3 caracteres.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Escribe un correo válido.");
  if (input.password.length < 8) throw new Error("La contraseña necesita al menos 8 caracteres.");
  const users = readUsers();
  if (users[email]) throw new Error("Ese correo ya tiene una cuenta en este navegador.");
  if (Object.values(users).some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    throw new Error("Ese nombre de usuario ya está en uso en este navegador.");
  }
  const salt = randomSalt();
  const stored: StoredUser = {
    username,
    email,
    role: "miembro",
    authProvider: "local",
    bio: "",
    avatarUrl: null,
    createdAt: new Date().toISOString(),
    salt,
    passwordHash: await hashPassword(salt, input.password),
  };
  users[email] = stored;
  writeUsers(users);
  localStorage.setItem(SESSION_KEY, email);
  notify();
  return publicUser(stored);
}

export async function loginLocalAccount(input: { identifier: string; password: string }): Promise<LocalUser> {
  const id = input.identifier.trim().toLowerCase();
  const users = readUsers();
  const found = users[id] ?? Object.values(users).find((u) => u.username.toLowerCase() === id);
  if (!found) throw new Error("No hay una cuenta con esos datos en este navegador. Crea tu cuenta primero.");
  const hash = await hashPassword(found.salt, input.password);
  if (hash !== found.passwordHash) throw new Error("Contraseña incorrecta.");
  localStorage.setItem(SESSION_KEY, found.email);
  notify();
  return publicUser(found);
}

export function logoutLocalAccount() {
  localStorage.removeItem(SESSION_KEY);
  notify();
}

function requireStoredUser(): StoredUser {
  const email = localStorage.getItem(SESSION_KEY);
  const users = readUsers();
  if (!email || !users[email]) throw new Error("Tu sesión expiró en este navegador. Inicia sesión otra vez.");
  return users[email];
}

export async function updateLocalProfile(input: { username: string; bio: string }): Promise<LocalUser> {
  const current = requireStoredUser();
  const username = input.username.trim();
  if (username.length < 3) throw new Error("El usuario necesita al menos 3 caracteres.");
  const users = readUsers();
  if (Object.values(users).some((u) => u.email !== current.email && u.username.toLowerCase() === username.toLowerCase())) {
    throw new Error("Ese nombre de usuario ya está en uso en este navegador.");
  }
  users[current.email] = { ...current, username, bio: input.bio.slice(0, 180) };
  writeUsers(users);
  notify();
  return publicUser(users[current.email]);
}

export async function changeLocalPassword(input: { currentPassword: string; newPassword: string }): Promise<void> {
  const current = requireStoredUser();
  if (input.newPassword.length < 8) throw new Error("La nueva contraseña necesita al menos 8 caracteres.");
  const hash = await hashPassword(current.salt, input.currentPassword);
  if (hash !== current.passwordHash) throw new Error("La contraseña actual no coincide.");
  const salt = randomSalt();
  const users = readUsers();
  users[current.email] = { ...current, salt, passwordHash: await hashPassword(salt, input.newPassword) };
  writeUsers(users);
}

export async function uploadLocalAvatar(dataUrl: string): Promise<LocalUser> {
  const current = requireStoredUser();
  const users = readUsers();
  users[current.email] = { ...current, avatarUrl: dataUrl };
  try {
    writeUsers(users);
  } catch {
    throw new Error("La imagen es demasiado pesada para guardarla en este navegador. Prueba una más pequeña.");
  }
  notify();
  return publicUser(users[current.email]);
}

// --- Me gusta y comentarios locales (por anuncio, en este navegador) ---
export type LocalInteractionData = {
  likes: string[];
  comments: { username: string; avatarUrl: string | null; body: string; createdAt: string }[];
};

function readInteractions(): Record<string, LocalInteractionData> {
  try {
    return JSON.parse(localStorage.getItem(INTERACTIONS_KEY) ?? "{}") as Record<string, LocalInteractionData>;
  } catch {
    return {};
  }
}

export function getLocalInteraction(announcementId: number): LocalInteractionData {
  return readInteractions()[String(announcementId)] ?? { likes: [], comments: [] };
}

export function toggleLocalLike(announcementId: number, email: string): LocalInteractionData {
  const all = readInteractions();
  const current = getLocalInteraction(announcementId);
  const likes = current.likes.includes(email) ? current.likes.filter((e) => e !== email) : [...current.likes, email];
  all[String(announcementId)] = { ...current, likes };
  localStorage.setItem(INTERACTIONS_KEY, JSON.stringify(all));
  return all[String(announcementId)];
}

export function addLocalComment(announcementId: number, user: { username: string; avatarUrl: string | null }, body: string): LocalInteractionData {
  const all = readInteractions();
  const current = getLocalInteraction(announcementId);
  const comments = [...current.comments, { username: user.username, avatarUrl: user.avatarUrl, body: body.slice(0, 600), createdAt: new Date().toISOString() }];
  all[String(announcementId)] = { ...current, comments };
  localStorage.setItem(INTERACTIONS_KEY, JSON.stringify(all));
  return all[String(announcementId)];
}
