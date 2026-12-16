/**
 * Provision an administrator account.
 *
 * There is no public sign-up: accounts are created here, by someone with
 * access to the server environment.
 *
 *   ADMIN_EMAIL="you@example.com" ADMIN_PASSWORD="a-strong-passphrase" \
 *     npm run admin:create
 *
 * Options:
 *   --name "Full name"      display name (optional)
 *   --role staff|admin      default: admin
 *   --reset                 replace the password of an existing account
 *
 * The password is never echoed and only ever stored as a scrypt hash.
 */
import pg from "pg";
import { hashPassword, passwordPolicyError } from "../src/lib/auth/password.ts";
import { loadEnv, requireDatabaseUrl } from "./_env.mjs";

function arg(name) {
  const index = process.argv.indexOf(`--${name}`);
  if (index === -1) return undefined;
  const value = process.argv[index + 1];
  return value && !value.startsWith("--") ? value : "";
}

loadEnv();

const email = (arg("email") ?? process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
const password = arg("password") ?? process.env.ADMIN_PASSWORD ?? "";
const name = arg("name") ?? process.env.ADMIN_NAME ?? "";
const role = arg("role") ?? "admin";
const reset = process.argv.includes("--reset");

if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
  console.error("Provide a valid email: ADMIN_EMAIL=... npm run admin:create");
  process.exit(1);
}
if (!password) {
  console.error("Provide a password: ADMIN_PASSWORD=... npm run admin:create");
  process.exit(1);
}
const policy = passwordPolicyError(password);
if (policy) {
  console.error(policy);
  process.exit(1);
}
if (role !== "admin" && role !== "staff") {
  console.error("Role must be 'admin' or 'staff'.");
  process.exit(1);
}

const client = new pg.Client({ connectionString: requireDatabaseUrl() });
await client.connect();

const existing = await client.query(
  "SELECT id FROM admin_users WHERE lower(email) = $1",
  [email],
);

const passwordHash = await hashPassword(password);

if (existing.rowCount && !reset) {
  await client.end();
  console.error(
    `An account already exists for ${email}. Re-run with --reset to replace its password.`,
  );
  process.exit(1);
}

if (existing.rowCount) {
  const id = existing.rows[0].id;
  await client.query(
    "UPDATE admin_users SET password_hash = $1, role = $2, name = COALESCE(NULLIF($3, ''), name), is_active = true WHERE id = $4",
    [passwordHash, role, name, id],
  );
  await client.query("DELETE FROM admin_sessions WHERE user_id = $1", [id]);
  console.log(`Password replaced for ${email} (role: ${role}). Existing sessions revoked.`);
} else {
  await client.query(
    "INSERT INTO admin_users (email, name, password_hash, role) VALUES ($1, $2, $3, $4)",
    [email, name, passwordHash, role],
  );
  console.log(`Administrator created: ${email} (role: ${role}).`);
}

await client.end();
