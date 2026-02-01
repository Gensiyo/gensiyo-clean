// src/lib/alphaStorage.ts
// 一个“安全的 localStorage 包装器”：SSR 下不炸；JSON 解析失败也不炸；不会出现空代码块（no-empty）。

export type AlphaStorageValue = unknown;

const PREFIX = "gensiyo:alpha:";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function keyOf(key: string): string {
  return `${PREFIX}${key}`;
}

/** 读取：失败返回 null（不会 throw） */
export function alphaGet<T = AlphaStorageValue>(key: string): T | null {
  if (!isBrowser()) return null;

  try {
    const raw = window.localStorage.getItem(keyOf(key));
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch (err) {
    // 不允许空 block：这里明确吞掉并返回 null
    console.warn("[alphaStorage] alphaGet failed:", key, err);
    return null;
  }
}

/** 写入：失败返回 false（不会 throw） */
export function alphaSet(key: string, value: AlphaStorageValue): boolean {
  if (!isBrowser()) return false;

  try {
    window.localStorage.setItem(keyOf(key), JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn("[alphaStorage] alphaSet failed:", key, err);
    return false;
  }
}

/** 删除：失败返回 false（不会 throw） */
export function alphaRemove(key: string): boolean {
  if (!isBrowser()) return false;

  try {
    window.localStorage.removeItem(keyOf(key));
    return true;
  } catch (err) {
    console.warn("[alphaStorage] alphaRemove failed:", key, err);
    return false;
  }
}

/** 清理所有 alpha 前缀数据：失败返回 0 */
export function alphaClearAll(): number {
  if (!isBrowser()) return 0;

  try {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(PREFIX)) keys.push(k);
    }
    keys.forEach((k) => window.localStorage.removeItem(k));
    return keys.length;
  } catch (err) {
    console.warn("[alphaStorage] alphaClearAll failed:", err);
    return 0;
  }
}

