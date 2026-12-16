import { redirect } from "next/navigation";
import { getSessionUser, type AdminRole, type SessionUser } from "./session";

/**
 * Authoritative authorization helpers.
 *
 * These run on the server for every protected page. Hiding a link is never the
 * control — each page and each mutation calls one of these itself.
 */

export async function requireUser(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");
  return user;
}

export async function requireRole(role: AdminRole): Promise<SessionUser> {
  const user = await requireUser();
  if (user.role !== role && !(role === "staff" && user.role === "admin")) {
    redirect("/admin?denied=1");
  }
  return user;
}

/** For server actions: return the user or throw (never a silent no-op). */
export async function requireUserOrThrow(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) throw new Error("Not authenticated");
  return user;
}
