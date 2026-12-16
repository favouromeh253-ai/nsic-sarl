/**
 * Apply `db/migrations/*.sql` in filename order.
 *
 * Each migration runs inside a transaction and is recorded in
 * `schema_migrations`, so the command is safe to re-run and to run from a
 * deployment step. It never rewrites history: an already-applied file is
 * skipped by name.
 *
 * Usage: npm run db:migrate
 */
import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { loadEnv, requireDatabaseUrl } from "./_env.mjs";

loadEnv();
const connectionString = requireDatabaseUrl();

const migrationsDir = path.resolve(process.cwd(), "db", "migrations");
const client = new pg.Client({ connectionString });

await client.connect();

await client.query(`
  CREATE TABLE IF NOT EXISTS schema_migrations (
    name       text PRIMARY KEY,
    applied_at timestamptz NOT NULL DEFAULT now()
  )
`);

const files = fs
  .readdirSync(migrationsDir)
  .filter((name) => name.endsWith(".sql"))
  .sort();

if (files.length === 0) {
  console.log("No migrations found in db/migrations.");
}

let applied = 0;

for (const file of files) {
  const { rowCount } = await client.query(
    "SELECT 1 FROM schema_migrations WHERE name = $1",
    [file],
  );
  if (rowCount) {
    console.log(`skip   ${file} (already applied)`);
    continue;
  }

  const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");

  try {
    await client.query("BEGIN");
    await client.query(sql);
    await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
    await client.query("COMMIT");
    applied += 1;
    console.log(`apply  ${file}`);
  } catch (error) {
    await client.query("ROLLBACK");
    console.error(`FAILED ${file}`);
    console.error(error instanceof Error ? error.message : error);
    await client.end();
    process.exit(1);
  }
}

await client.end();
console.log(
  applied === 0
    ? "Database is up to date."
    : `Applied ${applied} migration${applied === 1 ? "" : "s"}.`,
);
