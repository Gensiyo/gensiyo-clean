import type { AppLocale } from "./types";

function encode(value: string) {
  return encodeURIComponent(value);
}

export function buildLoginHref(locale: AppLocale, redirectTo?: string) {
  const params = new URLSearchParams();
  params.set("locale", locale);

  if (redirectTo) {
    params.set("redirect", redirectTo);
  }

  return `/login?${params.toString()}`;
}

export function buildSignUpHref(locale: AppLocale, redirectTo?: string) {
  const params = new URLSearchParams();
  params.set("locale", locale);

  if (redirectTo) {
    params.set("redirect", redirectTo);
  }

  return `/sign-up?${params.toString()}`;
}

export function buildLaunchHref(locale: AppLocale, redirectTo?: string) {
  const params = new URLSearchParams();
  params.set("locale", locale);

  if (redirectTo) {
    params.set("redirect", redirectTo);
  }

  return `/launch?${params.toString()}`;
}

