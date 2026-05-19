export type ThemeValue = "Dark" | "Light" | "System";

export function normalizeTheme(value?: string | null): ThemeValue {
  if (value === "Light" || value === "System") {
    return value;
  }
  return "Dark";
}

export function resolveEffectiveTheme(value?: string | null): "dark" | "light" {
  const normalized = normalizeTheme(value);

  if (normalized === "Light") return "light";

  // 第一版先把 System 回落到 dark
  return "dark";
}

