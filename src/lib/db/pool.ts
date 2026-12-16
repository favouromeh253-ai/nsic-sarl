import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from "pg";
import type { Db } from "./types";

/**
 * Postgres connection pool.
 *
 * A single pool per process, cached on `globalThis` so Next's dev-mode module
 * reloading does not leak connections. Every query is parameterised — no SQL is
 * ever assembled from user input.
 *
 * Configuration:
 *   DATABASE_URL       required in any environment that touches the database
 *   DATABASE_POOL_MAX  optional, defaults to 5 (serverless-friendly)
 */

const globalForPool = globalThis as unknown as { __nsicPool?: Pool };

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getPool(): Pool {
  if (globalForPool.__nsicPool) return globalForPool.__nsicPool;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not configured. Copy .env.example to .env.local and set DATABASE_URL.",
    );
  }

  const max = Number(process.env.DATABASE_POOL_MAX ?? "5");

  const pool = new Pool({
    connectionString,
    max: Number.isFinite(max) && max > 0 ? max : 5,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
  });

  // A pool-level error must not crash the process (e.g. a dropped idle client).
  pool.on("error", (error) => {
    console.error("Postgres pool error:", error.message);
  });

  globalForPool.__nsicPool = pool;
  return pool;
}

/** Run one parameterised statement. */
export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: readonly unknown[] = [],
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, params as unknown[]);
}

/**
 * Run a unit of work inside a transaction. Rolls back on any thrown error and
 * returns the callback's result.
 */
export async function withTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Adapter handed to the domain modules (src/lib/admin/*), which depend on the
 * structural `Db` interface rather than on `pg` directly.
 */
export const db: Db = {
  async query<T>(text: string, params: readonly unknown[] = []): Promise<{ rows: T[] }> {
    const result = await query(text, params);
    return { rows: result.rows as unknown as T[] };
  },
};
