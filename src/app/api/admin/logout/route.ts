import { NextResponse, type NextRequest } from "next/server";
import { destroySession } from "@/lib/auth/session";

/**
 * Administrator sign-out. POST only — a GET must not be able to end someone's
 * session (image tags and prefetchers issue GETs).
 */

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  await destroySession();
  return NextResponse.redirect(new URL("/admin/login", request.url), 303);
}
