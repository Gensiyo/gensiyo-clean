import type { AppLocale } from "./types";

export function withLocale(locale: AppLocale, path: string) {
  if (!path.startsWith("/")) {
    return `/${locale}/${path}`;
  }

  if (path === "/") {
    return `/${locale}`;
  }

  return `/${locale}${path}`;
}

