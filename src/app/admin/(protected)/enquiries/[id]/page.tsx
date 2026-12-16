import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db/pool";
import { getEnquiry, listEnquiryNotes } from "@/lib/admin/enquiries";
import { ENQUIRY_STATUSES } from "@/lib/admin/validation";
import {
  AdminHeading,
  AdminNotice,
  buttonClass,
  formatUtc,
  inputClass,
  textareaClass,
} from "@/components/admin/ui";

export const dynamic = "force-dynamic";

function Row({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 border-b border-border py-3">
      <dt className="w-40 shrink-0 text-[0.75rem] font-semibold tracking-[0.1em] text-content-muted uppercase">
        {label}
      </dt>
      <dd className="whitespace-pre-wrap text-[0.9375rem] text-content">{value}</dd>
    </div>
  );
}

export default async function AdminEnquiryDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;

  const enquiry = await getEnquiry(db, id);
  if (!enquiry) notFound();

  const notes = await listEnquiryNotes(db, id);

  return (
    <div className="max-w-3xl">
      <AdminHeading title={enquiry.reference}>
        <Link href="/admin/enquiries" className="text-[0.8125rem] font-semibold text-action">
          Back to enquiries
        </Link>
      </AdminHeading>

      <AdminNotice notice={query.notice} error={query.error} />

      <p className="mb-6 text-[0.8125rem] text-content-muted">
        {enquiry.kind === "quotation" ? "Quotation request" : "Contact message"} ·{" "}
        {enquiry.locale.toUpperCase()} · received {formatUtc(enquiry.created_at)}
      </p>

      <dl className="border-t border-border">
        <Row label="Name" value={enquiry.full_name} />
        <Row label="Company" value={enquiry.company} />
        <Row label="Email" value={enquiry.email} />
        <Row label="Phone" value={enquiry.phone} />
        <Row label="Subject" value={enquiry.subject} />
        <Row label="Product" value={enquiry.product_interest} />
        <Row label="Quantity" value={enquiry.quantity} />
        <Row label="Packaging" value={enquiry.packaging_preference} />
        <Row label="Message" value={enquiry.message} />
      </dl>

      <form method="post" action="/api/admin/enquiries" className="mt-8 flex flex-wrap items-end gap-4">
        <input type="hidden" name="intent" value="status" />
        <input type="hidden" name="id" value={enquiry.id} />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="status" className="text-[0.8125rem] font-semibold text-content">
            Status
          </label>
          <select id="status" name="status" defaultValue={enquiry.status} className={inputClass}>
            {ENQUIRY_STATUSES.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className={buttonClass}>
          Update status
        </button>
      </form>
      <p className="mt-2 text-[0.75rem] text-content-muted">
        A status records how the request is being handled. It does not mean a quotation was
        issued.
      </p>

      <section className="mt-12">
        <h2 className="font-display text-lg font-semibold text-content">Internal notes</h2>
        <p className="mt-1 text-[0.8125rem] text-content-muted">
          Visible to administrators only — never shown on the public website.
        </p>

        {notes.length === 0 ? (
          <p className="mt-4 text-[0.875rem] text-content-muted">No notes yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {notes.map((note) => (
              <li key={note.id} className="py-4">
                <p className="whitespace-pre-wrap text-[0.9375rem] text-content">{note.body}</p>
                <p className="mt-1 text-[0.75rem] text-content-muted">
                  {note.author_email ?? "Deleted user"} · {formatUtc(note.created_at)}
                </p>
              </li>
            ))}
          </ul>
        )}

        <form method="post" action="/api/admin/enquiries" className="mt-6 grid gap-4">
          <input type="hidden" name="intent" value="note" />
          <input type="hidden" name="id" value={enquiry.id} />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="note" className="text-[0.8125rem] font-semibold text-content">
              Add a private note
            </label>
            <textarea id="note" name="note" rows={3} required className={textareaClass} />
          </div>
          <div>
            <button type="submit" className={buttonClass}>
              Add note
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
