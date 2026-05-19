import type { AppDictionary } from "./types";
import type { PathKeys } from "./pathKeys";

export function t(
  dictionary: AppDictionary,
  path: PathKeys<AppDictionary>,
): string {
  const parts = path.split(".");
  let current: unknown = dictionary;

  for (const part of parts) {
    if (
      current &&
      typeof current === "object" &&
      part in (current as Record<string, unknown>)
    ) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }

  return typeof current === "string" ? current : path;
}

