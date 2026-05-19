// src/components/gen-invest/InvestItemClient.tsx
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/lang";
import {
  readInvestState,
  upsertItem,
  removeItem,
  horizonLabel,
  type Horizon,
  type InvestItem,
} from "@/lib/gen-invest/storage";

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "事项",
      notFound: "未找到该事项（可能已被删除）。",
      name: "标题",
      note: "备注",
      horizon: "时间尺度",
      lockIn: "锁定强度（越高越难退出）",
      planB: "Plan B（第二方案，一句话）",
      exit: "Exit（退出路径，一句话）",
      save: "保存",
      back: "返回",
      del: "删除",
      presence: "进入 Presence Mode（60秒）",
      saved: "已保存",
      confirmDelete: "确定删除？此操作不可撤销。",
    };
  }
  if (lang === "de") {
    return {
      title: "Item",
      notFound: "Item nicht gefunden (evtl. gelöscht).",
      name: "Titel",
      note: "Notiz",
      horizon: "Zeitskala",
      lockIn: "Lock-in (je höher, desto schwerer zu exit)",
      planB: "Plan B (ein Satz)",
      exit: "Exit (ein Satz)",
      save: "Speichern",
      back: "Zurück",
      del: "Löschen",
      presence: "Presence Mode (60s)",
      saved: "Gespeichert",
      confirmDelete: "Wirklich löschen? Nicht rückgängig.",
    };
  }
  return {
    title: "Item",
    notFound: "Item not found (maybe deleted).",
    name: "Title",
    note: "Note",
    horizon: "Timescale",
    lockIn: "Lock-in (higher = harder to exit)",
    planB: "Plan B (one line)",
    exit: "Exit (one line)",
    save: "Save",
    back: "Back",
    del: "Delete",
    presence: "Enter Presence Mode (60s)",
    saved: "Saved",
    confirmDelete: "Delete this item? This cannot be undone.",
  };
}

export default function InvestItemClient({ lang, id }: { lang: Lang; id: string }) {
  const router = useRouter();
  const dict = t(lang);

  const existing = useMemo(() => {
    const st = readInvestState();
    return st.items.find((x) => x.id === id) ?? null;
  }, [id]);

  const [title, setTitle] = useState(existing?.title ?? "");
  const [note, setNote] = useState(existing?.note ?? "");
  const [horizon, setHorizon] = useState<Horizon>(existing?.horizon ?? "near");
  const [lockIn, setLockIn] = useState<number>(existing?.lockIn ?? 0.3);
  const [planB, setPlanB] = useState(existing?.planB ?? "");
  const [exit, setExit] = useState(existing?.exit ?? "");
  const [savedPulse, setSavedPulse] = useState(false);

  if (!existing) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-12">
        <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
          <div className="text-2xl font-semibold">{dict.title}</div>
          <div className="mt-3 text-sm opacity-80">{dict.notFound}</div>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => router.push("/gen-invest")}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              {lang === "zh" ? "返回列表" : lang === "de" ? "Zur Liste" : "Back to list"}
            </button>
          </div>
        </div>
      </main>
    );
  }

  function save() {
    const now = Date.now();
    const next: InvestItem = {
      ...existing,
      title: title.trim() || "Untitled",
      note: note.trim() || undefined,
      horizon,
      lockIn: clamp01(lockIn),
      planB: planB.trim() || undefined,
      exit: exit.trim() || undefined,
      updatedAt: now,
    };
    upsertItem(next);
    setSavedPulse(true);
    setTimeout(() => setSavedPulse(false), 900);
  }

  function del() {
    if (!confirm(dict.confirmDelete)) return;
    removeItem(existing.id);
    router.push("/gen-invest");
  }

  function goPresence() {
    // 带 id 过去，Presence 完成后回写这个 item
    router.push(`/gen-invest/presence?item=${encodeURIComponent(existing.id)}`);
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-2xl font-semibold">{dict.title}</div>
            <div className="mt-2 text-sm opacity-80">{existing.id}</div>
          </div>

          <button
            type="button"
            onClick={goPresence}
            className="rounded-2xl bg-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/20"
          >
            {dict.presence}
          </button>
        </div>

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

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <div className="text-xs opacity-70">{dict.horizon}</div>
              <select
                value={horizon}
                onChange={(e) => setHorizon(e.target.value as Horizon)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
              >
                <option value="now">{horizonLabel(lang, "now")}</option>
                <option value="near">{horizonLabel(lang, "near")}</option>
                <option value="mid">{horizonLabel(lang, "mid")}</option>
                <option value="long">{horizonLabel(lang, "long")}</option>
              </select>
            </div>

            <div>
              <div className="text-xs opacity-70">{dict.lockIn}</div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={lockIn}
                onChange={(e) => setLockIn(Number(e.target.value))}
                className="mt-3 w-full"
              />
              <div className="mt-1 text-xs opacity-70">
                {Math.round(lockIn * 100)}%
              </div>
            </div>
          </div>

          <div>
            <div className="text-xs opacity-70">{dict.planB}</div>
            <input
              value={planB}
              onChange={(e) => setPlanB(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
            />
          </div>

          <div>
            <div className="text-xs opacity-70">{dict.exit}</div>
            <input
              value={exit}
              onChange={(e) => setExit(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 items-center">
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

          <button
            type="button"
            onClick={del}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
          >
            {dict.del}
          </button>

          {savedPulse ? (
            <span className="text-xs opacity-70">{dict.saved}</span>
          ) : null}
        </div>
      </div>
    </main>
  );
}

