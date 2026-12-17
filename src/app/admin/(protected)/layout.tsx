import Link from "next/link";
import { requireUser } from "@/lib/auth/guard";

/**
 * Authenticated dashboard shell.
 *
 * `requireUser()` runs here for every protected page, and each page/action
 * re-checks authorization on its own — this layout is convenience, not the
 * control.
 */

const NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/groups", label: "Groups" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/documents", label: "Documents" },
] as const;

export default async function AdminProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await requireUser();

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-surface-raised">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4">
          <Link href="/admin" className="font-display text-[0.9375rem] font-semibold text-content">
            NSIC SARL <span className="text-content-muted">Admin</span>
          </Link>

          <nav aria-label="Administration" className="flex flex-wrap gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-2.5 py-2 text-[0.8125rem] font-semibold text-content-muted hover:text-action"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3 text-[0.8125rem]">
            <span className="text-content-muted">
              {user.name ? `${user.name} · ` : ""}
              {user.email}
            </span>
            <form method="post" action="/api/admin/logout">
              <button
                type="submit"
                className="border border-border-strong px-3 py-1.5 font-semibold text-content hover:bg-cream-50"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
