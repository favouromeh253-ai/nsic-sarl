import { createHash } from "node:crypto";
import { query } from "../db/pool";

/**
 * Fixed-window rate limiter backed by Postgres.
 *
 * A counter lives in `rate_limit_buckets`, keyed by a SHA-256 of the scope
 * string (route + client address, or route + email) so no raw IP or address is
 * persisted. It is intentionally simple and works across serverless instances,
 * unlike an in-memory map.
 */

export type RateLimitResult = {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
};

export async function consumeRateLimit(
  scope: string,
  limit: number,
  windowSeconds: number,
): Promise<RateLimitResult> {
  const bucketKey = createHash("sha256").update(scope).digest("hex");

  const result = await query<{ hit_count: number; window_started_at: Date }>(
    `INSERT INTO rate_limit_buckets (bucket_key, window_started_at, hit_count)
     VALUES ($1, now(), 1)
     ON CONFLICT (bucket_key) DO UPDATE
       SET hit_count = CASE
             WHEN rate_limit_buckets.window_started_at
                  < now() - ($2::double precision * interval '1 second')
             THEN 1
             ELSE rate_limit_buckets.hit_count + 1
           END,
           window_started_at = CASE
             WHEN rate_limit_buckets.window_started_at
                  < now() - ($2::double precision * interval '1 second')
             THEN now()
             ELSE rate_limit_buckets.window_started_at
           END
     RETURNING hit_count, window_started_at`,
    [bucketKey, windowSeconds],
  );

  const row = result.rows[0];
  if (!row) return { allowed: true, remaining: limit, retryAfterSeconds: 0 };

  const elapsed = (Date.now() - row.window_started_at.getTime()) / 1000;
  return {
    allowed: row.hit_count <= limit,
    remaining: Math.max(0, limit - row.hit_count),
    retryAfterSeconds: Math.max(0, Math.ceil(windowSeconds - elapsed)),
  };
}

/** Drop a bucket (e.g. after a successful login so the counter resets). */
export async function clearRateLimit(scope: string): Promise<void> {
  const bucketKey = createHash("sha256").update(scope).digest("hex");
  await query("DELETE FROM rate_limit_buckets WHERE bucket_key = $1", [bucketKey]);
}

/** Configured limits, shared by login and the public enquiry forms. */
export const RATE_LIMITS = {
  login: { limit: 6, windowSeconds: 15 * 60 },
  enquiry: { limit: 5, windowSeconds: 10 * 60 },
} as const;
