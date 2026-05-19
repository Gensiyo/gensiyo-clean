// src/lib/mirror/irm04Translator.ts
import { IRM04_TRANSLATOR, type Scale } from "@/lib/i18n/mirror-irm04-translator";
#import {
  interpretIRM04 as _interpretIRM04,
  type IRM04Vector,
  type IRM04Interpretation,
  type Scale,
} from "@/lib/i18n/mirror-irm04-translator";

// src/lib/mirror/irm04Translator.ts
import type { Lang } from "@/lib/lang";

export type IRM04Vector = {
  I: number; // irreversibility 0..1
  B: number; // backup/optionality 0..1 (higher = safer)
  CG: number; // cognitive gravity 0..1
  presence: boolean;
};

export type TranslatorCard = {
  title: string;
  scopeText: string; // e.g. "Mirror → IRM-04"
  chips: {
    riskLabel: string;
    presenceText?: string;
  };
  headline: string;
  subtitle: string;
  metrics: { label: string; value: string }[];
  rules: string[];
  actions: string[];
};

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}
function pct(x: number) {
  return `${Math.round(clamp01(x) * 100)}%`;
}

function levelI(I: number) {
  if (I >= 0.6) return "high";
  if (I >= 0.35) return "mid";
  return "low";
}
function levelCG(CG: number) {
  if (CG >= 0.6) return "high";
  if (CG >= 0.35) return "mid";
  return "low";
}
function levelB(B: number) {
  // B 越高越安全
  if (B >= 0.65) return "good";
  if (B >= 0.4) return "mid";
  return "low";
}

function riskLabel(lang: Lang, I: number, B: number, CG: number) {
  const i = levelI(I);
  const b = levelB(B);
  const cg = levelCG(CG);

  const highRisk = (i === "high" && b === "low") || cg === "high";
  const midRisk = i === "mid" || cg === "mid" || b === "mid";

  if (lang === "zh") return highRisk ? "风险：高" : midRisk ? "风险：中" : "风险：低";
  if (lang === "de") return highRisk ? "Risiko: hoch" : midRisk ? "Risiko: mittel" : "Risiko: niedrig";
  return highRisk ? "Risk: high" : midRisk ? "Risk: mid" : "Risk: low";
}

function presenceText(lang: Lang, presence: boolean) {
  if (!presence) return undefined;
  if (lang === "zh") return "Presence 建议触发";
  if (lang === "de") return "Presence empfohlen";
  return "Presence suggested";
}

export function interpretIRM04(input: { lang: Lang; v: IRM04Vector }): TranslatorCard {
  const { lang, v } = input;
  const I = clamp01(v.I);
  const B = clamp01(v.B);
  const CG = clamp01(v.CG);
  const presence = !!v.presence;

  const iLv = levelI(I);
  const bLv = levelB(B);
  const cgLv = levelCG(CG);

  // Headline / subtitle
  let headline = "";
  let subtitle = "";
  let rules: string[] = [];
  let actions: string[] = [];

  if (lang === "zh") {
    headline =
      presence || cgLv === "high"
        ? "这不是“对错”问题：你正在接近不可逆区。"
        : iLv === "low" && bLv === "good"
        ? "可修正窗口较大：可以推进，但保持可逆子步。"
        : "进入“条件检查”状态：先扩展备选，再做承诺。";

    subtitle =
      "IRM-04 把不可逆性拆成三个量：I（不可逆强度）、B（备选余量）、CG（认知引力）。";

    rules = [
      "I 高：你越难撤回，越需要先做小承诺、可逆子步。",
      "B 低：没有 Plan B/试错空间时，任何承诺都更危险。",
      "CG 高：不是你“意志不够”，而是退出摩擦在上升（关系/成本/时间锁）。",
      "Presence Mode 不是奖励，而是“暂停—复查—缩小步幅”。",
    ];

    actions = [
      "把下一步拆成 1 个可逆子步（24–72h 可撤回）。",
      "写出 Plan B：退出路径 + 最坏情况成本上限。",
      "降低时间锁：避免一次性长周期绑定（合同/公开承诺/资源一次投满）。",
      presence ? "建议进入 Presence Mode：先回到 Kernel，再恢复推进。" : "如果出现外部催促：先延迟承诺，再重算 I/B/CG。",
    ];
  } else if (lang === "de") {
    headline =
      presence || cgLv === "high"
        ? "Kein „richtig/falsch“: du näherst dich einer irreversiblen Zone."
        : iLv === "low" && bLv === "good"
        ? "Korrigierbarkeit ist hoch: voran, aber in reversiblen Teilschritten."
        : "In den „Bedingungen prüfen“-Modus: erst Backups erweitern, dann committen.";

    subtitle =
      "IRM-04 zerlegt Irreversibilität in drei Größen: I (Irreversibilität), B (Backup-Spielraum), CG (kognitive Gravitation).";

    rules = [
      "Hohes I: schwer rückgängig → kleinere, reversible Schritte.",
      "Niedriges B: ohne Plan B/Experimentraum wird jeder Commit riskanter.",
      "Hohes CG: Exit-Reibung steigt (Beziehungen/Kosten/Time-Lock).",
      "Presence Mode ist kein Bonus, sondern „Pause—Review—kleiner werden“.",
    ];

    actions = [
      "Nächster Schritt als 1 reversibler Teilschritt (24–72h rücknehmbar).",
      "Plan B notieren: Exit-Pfad + Kostenobergrenze im Worst Case.",
      "Time-Lock senken: keine langfristige Bindung in einem Schritt.",
      presence ? "Presence Mode empfohlen: Kernel stabilisieren, dann Momentum wieder aufnehmen." : "Bei externem Druck: Commit verzögern und I/B/CG neu bewerten.",
    ];
  } else {
    headline =
      presence || cgLv === "high"
        ? "Not right/wrong: you’re approaching an irreversible zone."
        : iLv === "low" && bLv === "good"
        ? "High corrigibility: proceed, but keep steps reversible."
        : "Switch to condition-checking: expand backups before committing.";

    subtitle = "IRM-04 decomposes irreversibility into I (irreversibility), B (backup), CG (cognitive gravity).";

    rules = [
      "High I: harder to undo → use smaller reversible sub-steps.",
      "Low B: without Plan B / experiment space, any commitment becomes riskier.",
      "High CG: exit friction is rising (relationships/cost/time-lock).",
      "Presence Mode is not a reward; it’s ‘pause—review—shrink the step’.",
    ];

    actions = [
      "Make the next step 1 reversible sub-step (undoable within 24–72h).",
      "Write a Plan B: exit path + worst-case cost cap.",
      "Reduce time-lock: avoid long binding commitments in one shot.",
      presence ? "Enter Presence Mode: stabilize Kernel first, then resume momentum." : "If external tempo pushes you: delay commitment and recompute I/B/CG.",
    ];
  }

  const title = lang === "zh" ? "跨尺度认知翻译器" : lang === "de" ? "Skalen-Übersetzer" : "Cross-Scale Translator";

  return {
    title,
    scopeText: "Mirror → IRM-04",
    chips: {
      riskLabel: riskLabel(lang, I, B, CG),
      presenceText: presenceText(lang, presence),
    },
    headline,
    subtitle,
    metrics: [
      { label: lang === "zh" ? "不可逆 I" : lang === "de" ? "Irreversibilität I" : "Irreversibility I", value: pct(I) },
      { label: lang === "zh" ? "备选 B" : lang === "de" ? "Backup B" : "Backup B", value: pct(B) },
      { label: lang === "zh" ? "引力 CG" : lang === "de" ? "Gravitation CG" : "Gravity CG", value: pct(CG) },
    ],
    rules,
    actions,
  };
}

export type { Scale, IRM04Vector, IRM04Interpretation };

export function interpretIRM04(lang: Lang, scale: Scale, v: IRM04Vector): IRM04Interpretation {
  return _interpretIRM04(lang, scale, v);
}
export type IRM04Vector = { I: number; B: number; CG: number; PM: boolean };

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export function presenceSuggested(v: IRM04Vector) {
  // 你原来的触发逻辑：CG 高 OR (I 高 AND B 低)
  return v.CG >= 0.6 || (v.I >= 0.6 && v.B <= 0.4);
}

export function interpretIRM04(lang: Lang, scale: Scale, v: IRM04Vector) {
  const dict = IRM04_TRANSLATOR[lang] ?? IRM04_TRANSLATOR.en;
  const pack = dict.scales[scale];

  const vec = { I: clamp01(v.I), B: clamp01(v.B), CG: clamp01(v.CG), PM: !!v.PM };
  const suggested = presenceSuggested(vec);

  const pauseOn = suggested; // 这里直接用“建议进入 Presence”作为强 pause 信号（你也可以改成更细）

  return {
    ui: dict.ui,
    labels: dict.labels,
    presence: dict.presence,
    scaleLabel: pack.label,
    headline: pauseOn ? pack.headline_pause : pack.headline_ok,
    meaning: pack.meaning(vec),
    actions: (pauseOn ? pack.actions_pause : pack.actions_ok)(vec),
    suggested,
    trace: {
      ...vec,
      suggested,
      scale,
    },
  };
}

{hwMeta ? (
  <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
    <div className="flex items-start justify-between gap-3">
      <div>
        <div className="text-xs font-semibold opacity-80">
          {hwMeta.didReset
            ? lang === "zh"
              ? "✅ 已更新训练计划：回访窗口已重置"
              : lang === "de"
              ? "✅ Trainingsplan aktualisiert: Follow-up-Fenster zurückgesetzt"
              : "✅ Training plan updated: follow-up window reset"
            : lang === "zh"
            ? "ℹ️ 变化较小：本次不重置回访窗口（避免误触）"
            : lang === "de"
            ? "ℹ️ Kleine Änderung: Fenster nicht zurückgesetzt (gegen Fehlklick)"
            : "ℹ️ Small change: window not reset (avoid mis-trigger)"}
        </div>

        <div className="mt-1 text-[11px] opacity-70">
          {lang === "zh"
            ? `回访到期：${hwMeta.dueTs ? new Date(hwMeta.dueTs).toLocaleString() : "—"}`
            : lang === "de"
            ? `Fällig: ${hwMeta.dueTs ? new Date(hwMeta.dueTs).toLocaleString() : "—"}`
            : `Due: ${hwMeta.dueTs ? new Date(hwMeta.dueTs).toLocaleString() : "—"}`}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowDelta((v) => !v)}
        className="text-[11px] font-semibold opacity-70 hover:opacity-100 transition"
      >
        {showDelta
          ? lang === "zh"
            ? "隐藏 Δ"
            : lang === "de"
            ? "Δ ausblenden"
            : "Hide Δ"
          : lang === "zh"
          ? "显示 Δ"
          : lang === "de"
          ? "Δ anzeigen"
          : "Show Δ"}
      </button>
    </div>

    {showDelta ? (
      <div className="mt-2 text-[11px] opacity-70">
        Δ = {hwMeta.delta.toFixed(3)} (threshold = 0.080)
      </div>
    ) : null}

    <div className="mt-3 flex flex-wrap gap-2">
      <Link
        href={`/sandbox/homework/${hwMeta.id}`}
        className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-black hover:bg-cyan-400 transition"
      >
        {lang === "zh" ? "去回访作业 →" : lang === "de" ? "Zur Aufgabe →" : "Open homework →"}
      </Link>

      <Link
        href="/sandbox/homework"
        className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
      >
        {lang === "zh" ? "作业列表 →" : lang === "de" ? "Liste →" : "List →"}
      </Link>
    </div>
  </div>
) : null}

