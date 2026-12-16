import Link from "next/link";
import { query } from "@/lib/db/pool";

export const dynamic = "force-dynamic";

type Overview = {
  products_total: number;
  products_published: number;
  categories_total: number;
  groups_total: number;
  enquiries_new: number;
  enquiries_in_progress: number;
  quotations_total: number;
  documents_total: number;
  images_total: number;
};

/**
 * Dashboard overview — every number comes from a live count, never a stored
 * statistic. There is nothing to show that is not in the database.
 */
export default async function AdminOverviewPage() {
  const counts = await query<Overview>(`
    SELECT
      (SELECT count(*)::int FROM products)                                 AS products_total,
      (SELECT count(*)::int FROM products WHERE is_published)              AS products_published,
      (SELECT count(*)::int FROM categories)                               AS categories_total,
      (SELECT count(*)::int FROM product_groups)                           AS groups_total,
      (SELECT count(*)::int FROM enquiries WHERE status = 'new')           AS enquiries_new,
      (SELECT count(*)::int FROM enquiries WHERE status = 'in_progress')   AS enquiries_in_progress,
      (SELECT count(*)::int FROM enquiries WHERE kind = 'quotation')       AS quotations_total,
      (SELECT count(*)::int FROM documents)                                AS documents_total,
      (SELECT count(*)::int FROM product_images)                           AS images_total
  `);

  const overview = counts.rows[0];
  if (!overview) return null;

  const recent = await query<{
    id: string;
    kind: string;
    reference: string;
    full_name: string;
    status: string;
    created_at: Date;
  }>(`
    SELECT id, kind, reference, full_name, status, created_at
      FROM enquiries
     ORDER BY created_at DESC
     LIMIT 6
  `);

  const cards: { label: string; value: number; hint?: string }[] = [
    { label: "Products", value: overview.products_total },
    {
      label: "Published products",
      value: overview.products_published,
      hint: `${overview.products_total - overview.products_published} unpublished`,
    },
    { label: "Categories", value: overview.categories_total },
    { label: "Product groups", value: overview.groups_total },
    { label: "New enquiries", value: overview.enquiries_new },
    { label: "In progress", value: overview.enquiries_in_progress },
    { label: "Quotation requests", value: overview.quotations_total },
    { label: "Product images", value: overview.images_total },
    { label: "Documents", value: overview.documents_total },
  ];

  return (
    <div>
      <h1 className="text-heading-3">Overview</h1>
      <p className="mt-2 text-[0.9375rem] text-content-muted">
        Live counts from the database. Enquiries are requests, not quotations.
      </p>

      <dl className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="bg-surface-raised p-5">
            <dt className="text-[0.75rem] font-semibold tracking-[0.1em] text-content-muted uppercase">
              {card.label}
            </dt>
            <dd className="mt-2 font-display text-2xl font-semibold text-content tabular-nums">
              {card.value}
            </dd>
            {card.hint ? (
              <p className="mt-1 text-[0.75rem] text-content-muted">{card.hint}</p>
            ) : null}
          </div>
        ))}
      </dl>

      <section className="mt-12">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-content">Recent enquiries</h2>
          <Link
            href="/admin/enquiries"
            className="text-[0.8125rem] font-semibold text-action hover:text-action-hover"
          >
            View all
          </Link>
        </div>

        {recent.rows.length === 0 ? (
          <p className="mt-4 border border-border bg-surface-raised p-6 text-[0.9375rem] text-content-muted">
            No enquiries have been received yet.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {recent.rows.map((row) => (
              <li key={row.id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3">
                <Link
                  href={`/admin/enquiries/${row.id}`}
                  className="font-display text-[0.9375rem] font-semibold text-action hover:text-action-hover"
                >
                  {row.reference}
                </Link>
                <span className="text-[0.875rem] text-content">{row.full_name}</span>
                <span className="text-[0.75rem] tracking-[0.1em] text-content-muted uppercase">
                  {row.kind}
                </span>
                <span className="text-[0.75rem] text-content-muted">{row.status}</span>
                <time
                  className="ml-auto text-[0.75rem] text-content-muted"
                  dateTime={row.created_at.toISOString()}
                >
                  {row.created_at.toISOString().slice(0, 16).replace("T", " ")} UTC
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
