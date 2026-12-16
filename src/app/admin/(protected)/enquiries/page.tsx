import Link from "next/link";
import { db } from "@/lib/db/pool";
import { listEnquiries } from "@/lib/admin/enquiries";
import { ENQUIRY_STATUSES, type EnquiryStatus } from "@/lib/admin/validation";
import { AdminHeading, AdminNotice, formatUtc, inputClass } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{
    kind?: string;
    status?: string;
    q?: string;
    notice?: string;
    error?: string;
  }>;
}) {
  const params = await searchParams;

  const kind = params.kind === "contact" || params.kind === "quotation" ? params.kind : undefined;
  const status = ENQUIRY_STATUSES.includes(params.status as EnquiryStatus)
    ? (params.status as EnquiryStatus)
    : undefined;
  const search = (params.q ?? "").trim();

  const enquiries = await listEnquiries(db, {
    kind,
    status,
    search: search || undefined,
  });

  return (
    <div>
      <AdminHeading title="Enquiries and quotation requests" />

      <AdminNotice notice={params.notice} error={params.error} />

      <form method="get" action="/admin/enquiries" className="mb-6 flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="q" className="text-[0.8125rem] font-semibold text-content">
            Search
          </label>
          <input id="q" name="q" defaultValue={search} className={inputClass} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="kind" className="text-[0.8125rem] font-semibold text-content">
            Type
          </label>
          <select id="kind" name="kind" defaultValue={kind ?? ""} className={inputClass}>
            <option value="">All</option>
            <option value="contact">Contact message</option>
            <option value="quotation">Quotation request</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="status" className="text-[0.8125rem] font-semibold text-content">
            Status
          </label>
          <select id="status" name="status" defaultValue={status ?? ""} className={inputClass}>
            <option value="">All</option>
            {ENQUIRY_STATUSES.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="min-h-11 border border-border-strong px-4 py-2 text-[0.875rem] font-semibold text-content hover:bg-cream-50"
        >
          Filter
        </button>
      </form>

      <div className="overflow-x-auto border border-border">
        <table className="w-full border-collapse text-left text-[0.875rem]">
          <thead className="bg-surface-raised">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Reference</th>
              <th scope="col" className="px-4 py-3 font-semibold">From</th>
              <th scope="col" className="px-4 py-3 font-semibold">Type</th>
              <th scope="col" className="px-4 py-3 font-semibold">Status</th>
              <th scope="col" className="px-4 py-3 font-semibold">Received</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map((enquiry) => (
              <tr key={enquiry.id} className="border-t border-border">
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/enquiries/${enquiry.id}`}
                    className="font-semibold text-action hover:text-action-hover"
                  >
                    {enquiry.reference}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  {enquiry.full_name}
                  <p className="text-[0.75rem] text-content-muted">{enquiry.email}</p>
                </td>
                <td className="px-4 py-3">{enquiry.kind}</td>
                <td className="px-4 py-3">{enquiry.status}</td>
                <td className="px-4 py-3 text-[0.75rem] text-content-muted">
                  {formatUtc(enquiry.created_at)}
                </td>
              </tr>
            ))}
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-content-muted">
                  No enquiries match these filters.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
