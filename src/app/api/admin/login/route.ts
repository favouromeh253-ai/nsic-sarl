import { NextResponse, type NextRequest } from "next/server";
import { query } from "@/lib/db/pool";
import { verifyAgainstPlaceholder, verifyPassword } from "@/lib/auth/password";
import { clearRateLimit, consumeRateLimit, RATE_LIMITS } from "@/lib/auth/rate-limit";
import { createSession } from "@/lib/auth/session";

/**
 * Administrator sign-in.
 *
 * A plain HTML form POST (no client JavaScript required), which also makes the
 * flow testable end to end. On success it redirects with 303 so the browser
 * follows with a GET. Failures redirect back with a short, non-revealing code —
 * never "user not found", never a stack trace.
 */

export const runtime = "nodejs";

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const direct = request.headers.get("x-real-ip");
  return forwarded?.split(",")[0]?.trim() || direct?.trim() || "unknown";
}

/** Only allow a post-login destination inside the dashboard. */
function safeNext(value: string): string | null {
  if (!value.startsWith("/admin")) return null;
  if (value.startsWith("//")) return null;
  return value;
}

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 254);
  const password = String(form.get("password") ?? "").slice(0, 200);
  const next = safeNext(String(form.get("next") ?? ""));

  const loginUrl = new URL("/admin/login", request.url);

  if (!email || !password) {
    loginUrl.searchParams.set("error", "missing");
    return NextResponse.redirect(loginUrl, 303);
  }

  const ip = clientIp(request);
  const limit = await consumeRateLimit(
    `login:${ip}`,
    RATE_LIMITS.login.limit,
    RATE_LIMITS.login.windowSeconds,
  );

  if (!limit.allowed) {
    loginUrl.searchParams.set("error", "throttled");
    loginUrl.searchParams.set("retry", String(limit.retryAfterSeconds));
    return NextResponse.redirect(loginUrl, 303);
  }

  const result = await query<{ id: string; password_hash: string; is_active: boolean }>(
    "SELECT id, password_hash, is_active FROM admin_users WHERE lower(email) = $1",
    [email],
  );
  const user = result.rows[0];

  // Always spend hash-verification time, so an unknown address is not answered
  // measurably faster than a known one.
  const verified =
    user && user.is_active
      ? await verifyPassword(password, user.password_hash)
      : await verifyAgainstPlaceholder(password);

  if (!user || !verified) {
    loginUrl.searchParams.set("error", "invalid");
    return NextResponse.redirect(loginUrl, 303);
  }

  await clearRateLimit(`login:${ip}`);
  await query("UPDATE admin_users SET last_login_at = now() WHERE id = $1", [user.id]);
  await createSession(user.id);

  return NextResponse.redirect(new URL(next ?? "/admin", request.url), 303);
}
