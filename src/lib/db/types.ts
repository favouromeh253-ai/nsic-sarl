/**
 * The database surface the domain modules depend on.
 *
 * Declared structurally (rather than importing `pg`) so that domain logic can
 * be tested against any client — including a bare `pg.Client` in `node --test`.
 */

export type DbResult<T> = { readonly rows: T[] };
export type DbRow = Record<string, unknown>;

export interface Db {
  query<T = DbRow>(text: string, params?: readonly unknown[]): Promise<DbResult<T>>;
}
