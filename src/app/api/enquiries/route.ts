import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db/pool";
import { createEnquiry } from "@/lib/admin/enquiries";
import { validateEnquiry } from "@/lib/admin/validation";
import { consumeRateLimit, RATE_LIMITS } from "@/lib/auth/rate-limit";

export const runtime = "nodejs";

/**
 * Public contact / quotation submission.
 *
 * Validates and persists on the server, rate-limits per client address, and
 * redirects back with the stored reference. It does **not** send email and never
 * claims to have: the confirmation only appears once the row exists in the
 * database.
 */

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const direct = request.headers.get("x-real-ip");
  return forwarded?.split(",")[0]?.trim() || direct?.trim() || "unknown";
}

/** Only ever redirect back to a same-site path. */
function safeReturn(value: string | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value.slice(0, 200);
}

function back(request: NextRequest, path: string, params: Record<string, string>) {
  const url = new URL(path, request.url);
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value);
  }
  url.hash = "enquiry-form";
  return NextResponse.redirect(url, 303);
}

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const data: Record<string, string> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value === "string") data[key] = value;
  }

  const returnTo = safeReturn(data.returnTo);

  const limit = await consumeRateLimit(
    `enquiry:${clientIp(request)}`,
    RATE_LIMITS.enquiry.limit,
    RATE_LIMITS.enquiry.windowSeconds,
  );
  if (!limit.allowed) {
    return back(request, returnTo, { enquiryError: "throttled" });
  }

  // Honeypot: a field hidden from people, so a filled value is a bot.
  if ((data.website ?? "").trim() !== "") {
    return back(request, returnTo, { enquiryError: "rejected" });
  }

  const validation = validateEnquiry({
    kind: data.kind,
    fullName: data.fullName,
    company: data.company,
    email: data.email,
    phone: data.phone,
    subject: data.subject,
    message: data.message,
    productInterest: data.productInterest,
    quantity: data.quantity,
    packagingPreference: data.packagingPreference,
    locale: data.locale,
  });

  if (!validation.ok) {
    return back(request, returnTo, {
      enquiryError: "invalid",
      enquiryField: Object.keys(validation.errors)[0] ?? "",
    });
  }

  try {
    const created = await createEnquiry(db, validation.value);
    return back(request, returnTo, { enquiry: created.reference });
  } catch (error) {
    console.error("Enquiry submission failed:", error instanceof Error ? error.message : error);
    return back(request, returnTo, { enquiryError: "server" });
  }
}
