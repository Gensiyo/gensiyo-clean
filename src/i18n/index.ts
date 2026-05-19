import type { AppDictionary, AppLocale } from "./types";
import { en } from "./dictionaries/en";
import { de } from "./dictionaries/de";
import { zh } from "./dictionaries/zh";

export const dictionaries = {
  en,
  de,
  zh,
} satisfies Record<AppLocale, AppDictionary>;

