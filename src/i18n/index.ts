import { en, type Dictionary } from "./dictionaries/en";
import { fr } from "./dictionaries/fr";
import type { Locale } from "@/lib/site";

/**
 * Dictionary lookup. Both locales are statically imported rather than lazily
 * loaded: the site has two languages and a small copy deck, and static imports
 * keep every page a Server Component with no client-side i18n runtime.
 */
const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Replace `{token}` placeholders. Used for counts and registration lines. */
export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export type { Dictionary };
