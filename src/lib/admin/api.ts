import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { getSessionUser, type SessionUser } from "@/lib/auth/session";

/**
 * Shared plumbing for the administrative form handlers.
 *
 * Every handler calls `requireApiUser()` first — authorization is checked on
 * the server for each request, never inferred from a hidden link.
 */

export async function requireApiUser(): Promise<SessionUser | null> {
  return getSessionUser();
}

export function unauthorizedRedirect(request: NextRequest) {
  return NextResponse.redirect(new URL("/admin/login", request.url), 303);
}

export function unauthorizedJson() {
  return NextResponse.json({ error: "unauthorized" }, { status: 401 });
}

/** Post/Redirect/Get back into the dashboard with a short status code. */
export function redirectWith(
  request: NextRequest,
  path: string,
  params: Record<string, string> = {},
) {
  const url = new URL(path, request.url);
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value);
  }
  return NextResponse.redirect(url, 303);
}

/** Flatten a submitted form into plain strings (files are ignored here). */
export async function readForm(request: NextRequest): Promise<Record<string, string>> {
  const form = await request.formData();
  const data: Record<string, string> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value === "string") data[key] = value;
  }
  return data;
}

/**
 * Purge the cached public pages for both locales after a catalogue edit, so an
 * administrator's change is visible immediately instead of waiting for the
 * 60-second ISR window. Page-level `revalidate = 60` remains the safety net.
 */
export function revalidateCatalogue(): void {
  for (const locale of ["en", "fr"] as const) {
    try {
      revalidatePath(`/${locale}`, "layout");
    } catch (error) {
      console.error(
        "revalidatePath failed:",
        error instanceof Error ? error.message : error,
      );
    }
  }
}
