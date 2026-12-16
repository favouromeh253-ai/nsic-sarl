import { enCore } from "./en-core";
import { enPagesA } from "./en-pages-a";
import { enPagesB } from "./en-pages-b";
import { enPagesC } from "./en-pages-c";

/**
 * English copy, reassembled from part files (kept small so each is easy to
 * review and diff). `fr.ts` is typed against `typeof en`, so EN/FR parity is
 * enforced by the compiler: a key added here without a French counterpart is a
 * build error, not a blank space on a French page.
 */
export const en = {
  ...enCore,
  ...enPagesA,
  ...enPagesB,
  ...enPagesC,
} as const;

export type Dictionary = typeof en;
