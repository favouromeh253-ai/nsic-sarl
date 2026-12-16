import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

/**
 * Password hashing with Node's built-in scrypt — no native module, no extra
 * dependency.
 *
 * Stored format:  scrypt$<N>$<r>$<p>$<salt-b64url>$<hash-b64url>
 *
 * The parameters travel with the hash, so they can be raised later without
 * invalidating existing passwords.
 */

const scrypt = promisify(scryptCallback) as (
  password: string | Buffer,
  salt: string | Buffer,
  keylen: number,
  options: { N: number; r: number; p: number; maxmem?: number },
) => Promise<Buffer>;

const DEFAULT_PARAMS = { N: 16_384, r: 8, p: 1 } as const;
const SALT_BYTES = 16;
const KEY_BYTES = 64;

/** Minimum password length enforced when an administrator is provisioned. */
export const MIN_PASSWORD_LENGTH = 12;

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(SALT_BYTES);
  const derived = await scrypt(password.normalize("NFKC"), salt, KEY_BYTES, {
    ...DEFAULT_PARAMS,
    maxmem: 256 * DEFAULT_PARAMS.N * DEFAULT_PARAMS.r,
  });

  return [
    "scrypt",
    DEFAULT_PARAMS.N,
    DEFAULT_PARAMS.r,
    DEFAULT_PARAMS.p,
    salt.toString("base64url"),
    derived.toString("base64url"),
  ].join("$");
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;

  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  if (!Number.isInteger(N) || !Number.isInteger(r) || !Number.isInteger(p)) return false;
  if (N < 1024 || r < 1 || p < 1) return false;

  let salt: Buffer;
  let expected: Buffer;
  try {
    salt = Buffer.from(parts[4] ?? "", "base64url");
    expected = Buffer.from(parts[5] ?? "", "base64url");
  } catch {
    return false;
  }
  if (salt.length === 0 || expected.length === 0) return false;

  const derived = await scrypt(password.normalize("NFKC"), salt, expected.length, {
    N,
    r,
    p,
    maxmem: 256 * N * r,
  });

  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

let placeholderHash: Promise<string> | null = null;

/**
 * Burn roughly the same CPU as a real verification when the supplied email does
 * not exist, so response timing does not reveal which accounts are valid.
 */
export async function verifyAgainstPlaceholder(password: string): Promise<false> {
  placeholderHash ??= hashPassword("nsic-timing-placeholder");
  await verifyPassword(password, await placeholderHash);
  return false;
}

/** Simple policy check used when provisioning an account. */
export function passwordPolicyError(password: string): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (password.length > 200) return "Password must be at most 200 characters.";
  return null;
}
