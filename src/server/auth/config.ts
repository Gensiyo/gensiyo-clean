import type { AuthProviderName } from "./types";

export const AUTH_PROVIDER = (process.env.AUTH_PROVIDER ??
  "demo") as AuthProviderName;

