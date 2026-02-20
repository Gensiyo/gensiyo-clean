"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Lang } from "@/lib/lang";
import { newId, upsertItem, type Horizon } from "@/lib/gen-invest/storage";

function t(lang: Lang) {
  if (lang === "zh")
    return { title: "新增事项", name: "标题", note: "备注", save: "保存", back: "返回" };
  if (lang === "de")
    return { title: "Neues Item", name: "Titel", note: "Notiz", save: "Speichern", back: "Zurück" };
  return { title: "New item", name: "Title", note: "Note", save: "Save", back: "Back" };
}

export default function NewInvestItemClient({ lang }: { lang: Lang }) {
  const dict = t(lang);
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  function save() {
    const now = Date.now();
    const id = newId();
    upsertItem({
      id,
      title: title.trim() || "Untitled",
      note: note.trim() || undefined,
      horizon: "near" as Horizon,
      lockIn: 0.3,
      createdAt: now,
      updatedAt: now,
    });
    router.push(`/gen-invest/item/${id}`);
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-2xl font-semibold">{dict.title}</div>

        <div className="mt-6 space-y-4">
          <div>
            <div className="text-xs opacity-70">{dict.name}</div>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
            />
          </div>

          <div>
            <div className="text-xs opacity-70">{dict.note}</div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={4}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
          >
            {dict.back}
          </button>

          <button
            type="button"
            onClick={save}
            className="rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
          >
            {dict.save}
          </button>
        </div>
      </div>
    </main>
  );
}


