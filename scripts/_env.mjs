/**
 * Minimal `.env` loader for standalone Node scripts.
 *
 * Next.js loads `.env.local` automatically; plain Node scripts do not. This
 * reads `.env.local` then `.env` (never overriding an already-set variable) so
 * `npm run db:migrate` behaves like the app. No dependency required.
 */
import fs from "node:fs";
import path from "node:path";

export function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    const full = path.resolve(process.cwd(), file);
    if (!fs.existsSync(full)) continue;

    for (const line of fs.readFileSync(full, "utf8").split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;

      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;

      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      if (!(key in process.env)) process.env[key] = value;
    }
  }
}

/** `DATABASE_URL`, or a clear error telling the developer what to do. */
export function requireDatabaseUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error(
      "DATABASE_URL is not set.\n" +
        "Copy .env.example to .env.local and point DATABASE_URL at a Postgres instance.\n" +
        "Local development: `docker compose up -d db`",
    );
    process.exit(1);
  }
  return url;
}
