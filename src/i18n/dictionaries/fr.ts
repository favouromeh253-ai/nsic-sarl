import type { Dictionary } from "./en";
import { frCore } from "./fr-core";
import { frPagesA } from "./fr-pages-a";
import { frPagesB } from "./fr-pages-b";
import { frPagesC } from "./fr-pages-c";

/**
 * French copy, reassembled from part files. Typed as `Dictionary`, so this file
 * cannot compile unless it mirrors the English structure exactly.
 */
export const fr: Dictionary = {
  ...frCore,
  ...frPagesA,
  ...frPagesB,
  ...frPagesC,
};
