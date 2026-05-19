import { useTranslation } from "react-i18next";

/**
 * 安全把 i18n 键取成 string[]
 * - 支持数组: ["a","b"]
 * - 支持对象: {a:"...", b:"..."} -> Object.values
 * - 支持字符串: "a|b" 或按换行分隔
 * - 支持默认值 fallback
 */
export function useI18nArray(
  key: string,
  opts?: { fallback?: string[]; split?: RegExp | string }
): string[] {
  const { t } = useTranslation();
  const { fallback = [], split = /\r?\n|\|/ } = opts || {};

  const raw = t(key, { returnObjects: true }) as unknown;

  if (Array.isArray(raw)) {
    return raw.map(String).filter(Boolean);
  }
  if (raw && typeof raw === "object") {
    return Object.values(raw as Record<string, unknown>)
      .map(String)
      .filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw.split(split).map(s => s.trim()).filter(Boolean);
  }
  return fallback;
}
