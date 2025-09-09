// src/components/HistoryCard.tsx
import React, { useEffect, useState } from "react";
import { loadHistory, clearHistory, HistoryItem } from "@/lib/history";

type Props = {
  category: string; // e.g. "mirror-beta"
  title?: string;
};

export default function HistoryCard({ category, title = "历史记录" }: Props) {
  const [items, setItems] = useState<HistoryItem[]>([]);

  const refresh = () => setItems(loadHistory(category));

  useEffect(() => {
    refresh();
  }, [category]);

  useEffect(() => {
    // 监听自定义事件：history:updated
    const onUpdated = (e: Event) => {
      const ev = e as CustomEvent<{ category?: string }>;
      if (!ev.detail?.category || ev.detail.category === category) {
        refresh();
      }
    };
    document.addEventListener("history:updated", onUpdated);
    return () => document.removeEventListener("history:updated", onUpdated);
  }, [category]);

  return (
    <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <button
          onClick={() => {
            clearHistory(category);
            refresh();
          }}
          className="text-sm text-red-600 hover:text-red-700"
        >
          清空
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {items.length === 0 && <p className="text-gray-500 text-sm">暂无记录</p>}
        {items.map((it) => (
          <div key={it.id} className="rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-900">{it.title}</p>
                <p className="text-xs text-gray-500">
                  {new Date(it.createdAt).toLocaleString()} · {it.score} / {it.total}
                </p>
              </div>
              {it.meta?.version && (
                <span className="text-xs rounded-full bg-gray-100 px-2 py-1 text-gray-700">
                  {it.meta.version}
                </span>
              )}
            </div>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(it.dimensions).map(([k, v]) => (
                <div key={k} className="bg-gray-50 rounded-md p-2 flex items-center justify-between">
                  <span className="text-sm text-gray-700">{k}</span>
                  <span className="text-sm font-semibold text-gray-900">{v}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

