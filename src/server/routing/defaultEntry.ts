export const ALLOWED_DEFAULT_ENTRIES = [
  "/app",
  "/cockpit",
  "/gen-invest/irm09",
  "/sandbox",
  "/mirror",
] as const;

export type AllowedDefaultEntry = (typeof ALLOWED_DEFAULT_ENTRIES)[number];

export function isAllowedDefaultEntry(value: string): value is AllowedDefaultEntry {
  return ALLOWED_DEFAULT_ENTRIES.includes(value as AllowedDefaultEntry);
}

export function normalizeDefaultEntry(value?: string | null): AllowedDefaultEntry {
  if (value && isAllowedDefaultEntry(value)) {
    return value;
  }

  return "/app";
}

