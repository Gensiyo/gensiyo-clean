// src/lib/history.ts
export type HistoryItem = {
  id: string;
  createdAt: number;     // ms
  category: string;      // e.g. "mirror-beta"
  title: string;         // e.g. "Beta 训练画像"
  score: number;         // 0..N
  total: number;         // N
  dimensions: Record<string, number>; // 0..100
  meta?: Record<string, unknown>;
};

const KEY = "gensiyo_history_v1";

function readAll(): HistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as HistoryItem[]) : [];
  } catch {
    return [];
  }
}

function writeAll(items: HistoryItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function saveHistory(item: HistoryItem) {
  const list = readAll();
  list.unshift(item);
  writeAll(list.slice(0, 100)); // 最多保留100条
}

export function loadHistory(category?: string): HistoryItem[] {
  const list = readAll();
  return category ? list.filter((i) => i.category === category) : list;
}

export function clearHistory(category?: string) {
  if (!category) {
    writeAll([]);
    return;
  }
  const list = readAll().filter((i) => i.category !== category);
  writeAll(list);
}

