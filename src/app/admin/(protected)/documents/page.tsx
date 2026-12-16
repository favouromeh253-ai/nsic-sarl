import { db } from "@/lib/db/pool";
import { AdminHeading, AdminNotice, formatUtc } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

type DocumentRow = {
  id: string;
  title_en: string;
  title_fr: string;
  storage_key: string;
  mime_type: string;
  byte_size: number;
  is_public: boolean;
  created_at: Date;
};

/**
 * Documents register.
 *
 * Uploads are deliberately not enabled here yet: binary storage must be
 * configured first (see docs/operations.md). This screen reports the real
 * state of the table rather than pretending an upload succeeded.
 */
export default async function AdminDocumentsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const params = await searchParams;
  const result = await db.query<DocumentRow>(
    `SELECT id, title_en, title_fr, storage_key, mime_type, byte_size, is_public, created_at
       FROM documents
      ORDER BY created_at DESC`,
  );
  const documents = result.rows;

  return (
    <div>
      <AdminHeading title="Documents" />

      <AdminNotice notice={params.notice} error={params.error} />

      <div className="mb-6 max-w-3xl border border-border bg-surface-raised p-5 text-[0.875rem] text-content-muted">
        <p className="font-display font-semibold text-content">Document uploads are not enabled yet</p>
        <p className="mt-2">
          Storing files requires configuring the storage adapter (local persistent disk or an
          object store) and the upload limits. Until that is done — and recorded in
          <code className="mx-1">docs/operations.md</code> — this register lists only what
          already exists in the database. No certificate or technical document is created or
          claimed here.
        </p>
      </div>

      <div className="overflow-x-auto border border-border">
        <table className="w-full border-collapse text-left text-[0.875rem]">
          <thead className="bg-surface-raised">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Title</th>
              <th scope="col" className="px-4 py-3 font-semibold">Type</th>
              <th scope="col" className="px-4 py-3 font-semibold">Size</th>
              <th scope="col" className="px-4 py-3 font-semibold">Visibility</th>
              <th scope="col" className="px-4 py-3 font-semibold">Added</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((document) => (
              <tr key={document.id} className="border-t border-border">
                <td className="px-4 py-3">
                  {document.title_en}
                  <p className="text-[0.75rem] text-content-muted">{document.title_fr}</p>
                </td>
                <td className="px-4 py-3 text-content-muted">{document.mime_type}</td>
                <td className="px-4 py-3 tabular-nums text-content-muted">
                  {Math.round(document.byte_size / 1024)} KB
                </td>
                <td className="px-4 py-3">{document.is_public ? "Public" : "Private"}</td>
                <td className="px-4 py-3 text-[0.75rem] text-content-muted">
                  {formatUtc(document.created_at)}
                </td>
              </tr>
            ))}
            {documents.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-content-muted">
                  No documents have been registered.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
