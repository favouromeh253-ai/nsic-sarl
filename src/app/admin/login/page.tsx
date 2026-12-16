import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isDatabaseConfigured } from "@/lib/db/pool";
import { getSessionUser } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Sign in — NSIC SARL",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const ERROR_COPY: Record<string, string> = {
  missing: "Enter your email address and password.",
  invalid: "Those credentials were not recognised.",
  throttled: "Too many attempts. Wait a few minutes, then try again.",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const params = await searchParams;
  const configured = isDatabaseConfigured();

  if (configured) {
    const user = await getSessionUser();
    if (user) redirect("/admin");
  }

  const error = params.error ? (ERROR_COPY[params.error] ?? "Sign-in failed.") : null;
  const next = params.next?.startsWith("/admin") && !params.next.startsWith("//")
    ? params.next
    : "";

  return (
    <main className="grid min-h-screen place-items-center px-6 py-16">
      <div className="w-full max-w-md">
        <p className="font-display text-[0.75rem] font-semibold tracking-[0.14em] text-accent-content uppercase">
          NSIC SARL
        </p>
        <h1 className="text-heading-3 mt-3">Administration</h1>

        {!configured ? (
          <div className="mt-8 border border-warning/40 bg-surface-raised p-6">
            <h2 className="font-display font-semibold text-content">Database not configured</h2>
            <p className="mt-2 text-[0.9375rem] text-content-muted">
              Set <code>DATABASE_URL</code> in <code>.env.local</code>, then run{" "}
              <code>npm run db:migrate</code> and{" "}
              <code>npm run admin:create</code> to provision the first account.
            </p>
          </div>
        ) : (
          <form
            method="post"
            action="/api/admin/login"
            className="mt-8 grid gap-5 border border-border bg-surface-raised p-6 sm:p-8"
          >
            <input type="hidden" name="next" value={next} />
            {error ? (
              <p role="alert" className="border border-danger/40 bg-danger/5 px-4 py-3 text-[0.875rem] text-danger">
                {error}
              </p>
            ) : null}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-[0.8125rem] font-semibold text-content">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="username"
                autoFocus
                className="min-h-11 border border-border-strong bg-surface px-3 text-[0.9375rem] text-content focus:border-action"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-[0.8125rem] font-semibold text-content">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="min-h-11 border border-border-strong bg-surface px-3 text-[0.9375rem] text-content focus:border-action"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center bg-action px-6 py-3 font-display font-semibold text-action-content transition-colors hover:bg-action-hover"
            >
              Sign in
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
