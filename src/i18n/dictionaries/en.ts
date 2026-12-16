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

/**
 * Shape of the dictionary, with every literal type widened to `string`.
 *
 * `en` is declared `as const` so its keys are narrow and typo-safe, but that
 * also turns every value into a literal type ("Home", not string) — which would
 * make it impossible for French to satisfy the same type. `Widen` removes the
 * literals while keeping the exact structure, so `fr.ts` can be typed as
 * `Dictionary` and the compiler still enforces key-for-key parity (including
 * array element shapes).
 */
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? readonly Widen<U>[]
        : { readonly [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof en>;
