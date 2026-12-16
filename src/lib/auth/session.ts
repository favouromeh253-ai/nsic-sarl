import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { query } from "../db/pool";

/**
 * Server-side sessions.
 *
 * The cookie carries a random 256-bit token; the database stores only its
 * SHA-256 digest. Sessions are therefore revocable (delete the row) and a
 * leaked database dump cannot be replayed as a login.
 */

export const SESSION_COOKIE = "nsic_admin_session";

const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
const RENEW_WINDOW_MS = 4 * 60 * 60 * 1000; // renew when under 4 hours remain

export type AdminRole = "admin" | "staff";

export type SessionUser = {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: AdminRole;
};

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** Best-effort client address from the proxy headers; hashed before storage. */
export async function clientAddressHash(): Promise<string | null> {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for");
  const direct = headerList.get("x-real-ip");
  const ip = forwarded?.split(",")[0]?.trim() || direct?.trim();
  if (!ip) return null;
  return hashToken(ip).slice(0, 32);
}

export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  const headerList = await headers();
  const userAgent = headerList.get("user-agent")?.slice(0, 300) ?? null;

  await query(
    `INSERT INTO admin_sessions (user_id, token_hash, expires_at, ip_hash, user_agent)
     VALUES ($1, $2, $3, $4, $5)`,
    [userId, hashToken(token), expiresAt, await clientAddressHash(), userAgent],
  );

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

type SessionRow = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  session_id: string;
  expires_at: Date;
};

/**
 * Resolve the signed-in administrator, or null.
 *
 * Never trusts the cookie's contents beyond using it as a lookup key: the row
 * must exist, be unexpired, and belong to an active account.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const result = await query<SessionRow>(
    `SELECT u.id, u.email, u.name, u.role, s.id AS session_id, s.expires_at
       FROM admin_sessions s
       JOIN admin_users u ON u.id = s.user_id
      WHERE s.token_hash = $1
        AND s.expires_at > now()
        AND u.is_active = true`,
    [hashToken(token)],
  );

  const row = result.rows[0];
  if (!row) return null;

  const remaining = row.expires_at.getTime() - Date.now();
  if (remaining < RENEW_WINDOW_MS) {
    const nextExpiry = new Date(Date.now() + SESSION_TTL_MS);
    await query("UPDATE admin_sessions SET expires_at = $1, last_seen_at = now() WHERE id = $2", [
      nextExpiry,
      row.session_id,
    ]);
    cookieStore.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: nextExpiry,
    });
  } else {
    await query("UPDATE admin_sessions SET last_seen_at = now() WHERE id = $1", [row.session_id]);
  }

  return { id: row.id, email: row.email, name: row.name, role: row.role };
}

/** Remove the current session row and clear the cookie. */
export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    await query("DELETE FROM admin_sessions WHERE token_hash = $1", [hashToken(token)]);
  }
  cookieStore.delete(SESSION_COOKIE);
}

/** Revoke every session for a user (used on password change / deactivation). */
export async function destroyAllSessionsForUser(userId: string): Promise<void> {
  await query("DELETE FROM admin_sessions WHERE user_id = $1", [userId]);
}
