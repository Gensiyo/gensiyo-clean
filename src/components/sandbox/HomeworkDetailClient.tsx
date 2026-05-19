"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/lang";
import { readHomeworkById, updateHomework, appendRealityLog } from "@/lib/decision/cockpitBus";
import { generateRealitySentence } from "@/lib/sandbox/realitySentence";

type HW = {
  id: string;
  createdTs: number;
  dueTs: number;
  kind: string;
  status: "open" | "done" | "archived";
  payload?: any;
};

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "Homework · 回访",
      back: "返回列表",
      cockpit: "打开 Cockpit",
      save: "保存回访并生成句子",
      labels: {
        improved: "是否改善？",
        mu: "μ（0..1）",
        omega: "Ω（0..1）",
        notes: "备注（可选）",
      },
      improved: { yes: "是", no: "否", unk: "不确定" },
      sentence: "Reality Sentence",
      empty: "未找到该作业（可能已被清理或 id 不存在）。",
    };
  }
  if (lang === "de") {
    return {
      title: "Homework · Follow-up",
      back: "Zurück zur Liste",
      cockpit: "Cockpit öffnen",
      save: "Speichern & Satz generieren",
      labels: {
        improved: "Verbessert?",
        mu: "μ (0..1)",
        omega: "Ω (0..1)",
        notes: "Notiz (optional)",
      },
      improved: { yes: "Ja", no: "Nein", unk: "Unklar" },
      sentence: "Reality Sentence",
      empty: "Aufgabe nicht gefunden (id fehlt oder gelöscht).",
    };
  }
  return {
    title: "Homework · Follow-up",
    back: "Back to list",
    cockpit: "Open Cockpit",
    save: "Save & generate sentence",
    labels: {
      improved: "Improved?",
      mu: "μ (0..1)",
      omega: "Ω (0..1)",
      notes: "Notes (optional)",
    },
    improved: { yes: "Yes", no: "No", unk: "Unclear" },
    sentence: "Reality Sentence",
    empty: "Homework not found (missing or removed).",
  };
}

function toNum(x: string) {
  const n = Number(x);
  return Number.isFinite(n) ? n : undefined;
}

export default function HomeworkDetailClient({ lang, id }: { lang: Lang; id: string }) {
  const L = useMemo(() => t(lang), [lang]);

  const [hw, setHw] = useState<HW | null>(null);

  // form state
  const [improved, setImproved] = useState<"yes" | "no" | "unk">("unk");
  const [muNow, setMuNow] = useState<string>("");
  const [omegaNow, setOmegaNow] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [sentence, setSentence] = useState<string>("");

  useEffect(() => {
    const found = readHomeworkById(id) as any;
    setHw(found ?? null);

    const a = found?.payload?.answers;
    if (a) {
      setImproved(a.improved === true ? "yes" : a.improved === false ? "no" : "unk");
      setMuNow(a.muNow != null ? String(a.muNow) : "");
      setOmegaNow(a.omegaNow != null ? String(a.omegaNow) : "");
      setNotes(a.notes ?? "");
      if (found?.payload?.realitySentence?.text) setSentence(found.payload.realitySentence.text);
    }
  }, [id]);

  if (!hw) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="rounded-3xl border border-white/10 bg-black/40 p-6 space-y-4">
          <div className="text-sm opacity-80">{L.empty}</div>
          <Link
            href="/sandbox/homework"
            className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
          >
            {L.back} →
          </Link>
        </div>
      </main>
    );
  }

  const save = () => {
    const answers = {
      improved: improved === "yes" ? true : improved === "no" ? false : undefined,
      muNow: toNum(muNow),
      omegaNow: toNum(omegaNow),
      notes: notes || undefined,
    };

    // 读取“最后向量”（IRM04 会写入 payload.vector）
    const lastVector = hw.payload?.vector ?? hw.payload?.lastVector ?? undefined;

    // 简易历史统计（v0）：从 realityLog 中统计同 kind 数量
    // 这里我们让 storage 侧返回 history（更精细可后续做）
    import { readHomeworkById, updateHomework, appendRealityLog, getRealityHistory } from "@/lib/decision/cockpitBus";

// ...

const history = getRealityHistory(hw.kind);

const out = generateRealitySentence(
  lang === "zh" ? "zh" : lang === "de" ? "de" : "en",
  {
    kind: hw.kind,
    createdTs: hw.createdTs,
    dueTs: hw.dueTs,
    lastVector,
    answers,
    history, // ✅ Adaptive v1 注入
  }
);

    const out = generateRealitySentence(
      lang === "zh" ? "zh" : lang === "de" ? "de" : "en",
      {
        kind: hw.kind,
        createdTs: hw.createdTs,
        dueTs: hw.dueTs,
        lastVector,
        answers,
        history,
      }
    );

    // 1) 写回 homework（答案 + 句子）
    updateHomework(hw.id, {
      status: "done",
      payload: {
        ...(hw.payload ?? {}),
        answers,
        realitySentence: out,
      },
    });

    // 2) 追加到 Reality Log（用于 Adaptive Sentence Evolution）
    appendRealityLog({
      ts: Date.now(),
      kind: hw.kind,
      homeworkId: hw.id,
      weather: out.weather,
      tone: out.tone,
      text: out.text,
    });

    setSentence(out.text);
  };

  return (
    <main className="mx-auto max-w-4xl px-6 py-10 space-y-6">
      <header className="rounded-3xl border border-white/10 bg-black/40 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs opacity-60">#{hw.id}</div>
            <h1 className="text-2xl font-semibold tracking-tight">{L.title}</h1>
            <div className="mt-1 text-sm opacity-70">
              {hw.kind} · {hw.status.toUpperCase()}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/sandbox/homework"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold hover:bg-white/10 transition"
            >
              {L.back} →
            </Link>
            <Link
              href="/mirror/cockpit"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold hover:bg-white/10 transition"
            >
              {L.cockpit} →
            </Link>
          </div>
        </div>
      </header>

      {/* form */}
      <section className="rounded-3xl border border-white/10 bg-black/30 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2">
            <div className="text-xs opacity-70">{L.labels.improved}</div>
            <div className="flex flex-wrap gap-2">
              <Choice active={improved === "yes"} onClick={() => setImproved("yes")}>
                {L.improved.yes}
              </Choice>
              <Choice active={improved === "no"} onClick={() => setImproved("no")}>
                {L.improved.no}
              </Choice>
              <Choice active={improved === "unk"} onClick={() => setImproved("unk")}>
                {L.improved.unk}
              </Choice>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Field label={L.labels.mu} value={muNow} onChange={setMuNow} placeholder="0.00" />
              <Field label={L.labels.omega} value={omegaNow} onChange={setOmegaNow} placeholder="0.00" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2">
          <div className="text-xs opacity-70">{L.labels.notes}</div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full min-h-[90px] rounded-2xl border border-white/10 bg-black/30 p-3 text-sm outline-none"
            placeholder="…"
          />
        </div>

        <button
          type="button"
          onClick={save}
          className="w-full rounded-2xl bg-cyan-500/90 px-4 py-3 text-sm font-semibold text-black hover:bg-cyan-400 transition"
        >
          {L.save}
        </button>
      </section>

      {/* output sentence */}
      <section className="rounded-3xl border border-white/10 bg-black/30 p-6 space-y-3">
        <div className="text-sm font-semibold opacity-90">{L.sentence}</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/85 whitespace-pre-wrap">
          {sentence || "—"}
        </div>
      </section>
    </main>
  );
}

function Choice({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-xl border px-3 py-2 text-xs font-semibold transition",
        active ? "border-cyan-400/40 bg-cyan-400/10" : "border-white/10 bg-white/5 hover:bg-white/10",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <div className="text-xs opacity-70">{label}</div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none"
      />
    </label>
  );
}

