import "server-only";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Single admin account for the blog panel.
 * - ADMIN_USERNAME: the login name
 * - ADMIN_PASSWORD_HASH: made with `node scripts/hash-password.mjs "your password"` (the password itself is never stored)
 * - SESSION_SECRET: a long random string used to sign the login cookie
 */
const COOKIE = "pf_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours

export function authConfigured() {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD_HASH && (process.env.SESSION_SECRET?.length ?? 0) >= 32);
}

const safeEqual = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

export function checkCredentials(username: string, password: string) {
  if (!authConfigured()) return false;
  // stored as scrypt:<salt hex>:<hash hex> (":" because .env files expand "$")
  const [scheme, salt, hash] = process.env.ADMIN_PASSWORD_HASH!.split(":");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, Buffer.from(salt, "hex"), expected.length);
  // compare both, always, so timing doesn't reveal which one was wrong
  const userOk = safeEqual(Buffer.from(username), Buffer.from(process.env.ADMIN_USERNAME!));
  const passOk = safeEqual(actual, expected);
  return userOk && passOk;
}

const sign = (payload: string) => createHmac("sha256", process.env.SESSION_SECRET!).update(payload).digest("base64url");

export async function startSession() {
  const payload = Buffer.from(JSON.stringify({ u: process.env.ADMIN_USERNAME, exp: Date.now() + MAX_AGE * 1000 })).toString("base64url");
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  if (!authConfigured()) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  const [payload, sig] = value.split(".");
  if (!payload || !sig || !safeEqual(Buffer.from(sig), Buffer.from(sign(payload)))) return false;
  try {
    const { u, exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return u === process.env.ADMIN_USERNAME && typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

/** Use at the top of every admin page and every admin Server Action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
