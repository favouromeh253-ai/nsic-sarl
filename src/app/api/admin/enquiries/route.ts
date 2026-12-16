import type { NextRequest } from "next/server";
import { db } from "@/lib/db/pool";
import { redirectWith, requireApiUser, readForm, unauthorizedRedirect } from "@/lib/admin/api";
import { addEnquiryNote, getEnquiry, updateEnquiryStatus } from "@/lib/admin/enquiries";
import { ENQUIRY_STATUSES, type EnquiryStatus } from "@/lib/admin/validation";

export const runtime = "nodejs";

/** Change an enquiry's status, or append a private internal note. */
export async function POST(request: NextRequest) {
  const user = await requireApiUser();
  if (!user) return unauthorizedRedirect(request);

  const form = await readForm(request);
  const intent = (form.intent ?? "").trim();
  const id = (form.id ?? "").trim();

  if (!id) return redirectWith(request, "/admin/enquiries", { error: "missing-id" });

  const enquiry = await getEnquiry(db, id);
  if (!enquiry) return redirectWith(request, "/admin/enquiries", { error: "not-found" });

  if (intent === "status") {
    const status = form.status as EnquiryStatus;
    if (!ENQUIRY_STATUSES.includes(status)) {
      return redirectWith(request, `/admin/enquiries/${id}`, { error: "invalid-status" });
    }
    await updateEnquiryStatus(db, id, status);
    return redirectWith(request, `/admin/enquiries/${id}`, { notice: "status-updated" });
  }

  if (intent === "note") {
    const body = (form.note ?? "").trim();
    if (!body) return redirectWith(request, `/admin/enquiries/${id}`, { error: "empty-note" });
    await addEnquiryNote(db, id, user.id, body);
    return redirectWith(request, `/admin/enquiries/${id}`, { notice: "note-added" });
  }

  return redirectWith(request, `/admin/enquiries/${id}`, { error: "unknown-intent" });
}
