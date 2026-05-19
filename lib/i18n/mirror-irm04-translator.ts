// src/lib/i18n/mirror-irm04-translator.ts
import type { Lang } from "@/lib/lang";

export type Scale = "micro" | "meso" | "macro";

export type IRM04Vector = {
  I: number;   // 0..1 irreversibility
  B: number;   // 0..1 backup
  CG: number;  // 0..1 cognitive gravity
  PM: boolean; // presence already active (from url)
};

export type IRM04Interpretation = {
  labels: { I: string; B: string; CG: string; PM: string };
  ui: {
    title: string;
    subtitle: string;
    scale: string;
    micro: string;
    meso: string;
    macro: string;
    actions: string;
    showTrace: string;
    hideTrace: string;
    backMirror: string;
  };

  scaleLabel: string;
  headline: string;

  meaning: string[];
  actions: string[];

  suggested: boolean;

  presence: {
    on: string;
    off: string;
    suggested: string;
  };

  // 可用于 cockpit / logs
  trace: {
    scale: Scale;
    I: number;
    B: number;
    CG: number;
    PM: boolean;
    risk: "low" | "mid" | "high";
    corr: "wide" | "mid" | "narrow";
    logic: {
      highI: boolean;
      lowB: boolean;
      highCG: boolean;
      suggestPresence: boolean;
    };
  };
};

// ============ helpers ============
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

function riskBand(I: number, B: number, CG: number) {
  // 轻量可解释：不可逆 + 引力 - 备选
  const score = clamp01(0.45 * I + 0.45 * CG + 0.10 * (1 - B));
  if (score >= 0.66) return "high" as const;
  if (score >= 0.38) return "mid" as const;
  return "low" as const;
}

function corrWindow(I: number, B: number, CG: number) {
  // 可修正窗口：备选越高越宽；不可逆/引力越高越窄
  const narrowScore = clamp01(0.50 * I + 0.40 * CG + 0.10 * (1 - B));
  if (narrowScore >= 0.66) return "narrow" as const;
  if (narrowScore >= 0.40) return "mid" as const;
  return "wide" as const;
}

function shouldSuggestPresence(I: number, B: number, CG: number) {
  // 你之前 IRM04Check 的规则：CG 高 或 (I 高且 B 低)
  const highCG = CG >= 0.6;
  const highI_lowB = I >= 0.6 && B <= 0.4;
  return highCG || highI_lowB;
}

// ============ main ============
export function interpretIRM04(
  lang: Lang,
  scale: Scale,
  v: IRM04Vector
): IRM04Interpretation {
  const I = clamp01(v.I);
  const B = clamp01(v.B);
  const CG = clamp01(v.CG);
  const PM = !!v.PM;

  const band = riskBand(I, B, CG);
  const corr = corrWindow(I, B, CG);

  const highI = I >= 0.6;
  const lowB = B <= 0.4;
  const highCG = CG >= 0.6;

  const suggestPresence = shouldSuggestPresence(I, B, CG);

  // ---------- labels + ui ----------
  const base =
    lang === "zh"
      ? {
          labels: { I: "不可逆 I", B: "备选 B", CG: "引力 CG", PM: "Presence Mode" },
          ui: {
            title: "跨尺度认知翻译器",
            subtitle: "把同一组数值翻译成：个人 / 组织 / 文明三个尺度下的含义与行动。",
            scale: "尺度",
            micro: "Micro（个人）",
            meso: "Meso（组织）",
            macro: "Macro（文明）",
            actions: "行动建议",
            showTrace: "显示推理痕迹",
            hideTrace: "隐藏推理痕迹",
            backMirror: "返回 Mirror",
          },
          presence: {
            on: "当前处于 Presence Mode",
            off: "目前不必强制 Presence Mode",
            suggested: "建议进入 Presence Mode",
          },
        }
      : lang === "de"
      ? {
          labels: { I: "Irreversibilität I", B: "Backup B", CG: "Gravitation CG", PM: "Presence Mode" },
          ui: {
            title: "Cross-Scale Translator",
            subtitle: "Eine Zahlengruppe → Bedeutung & Aktionen auf Mikro/Meso/Makro.",
            scale: "Skala",
            micro: "Micro (Individuum)",
            meso: "Meso (Organisation)",
            macro: "Macro (Zivilisation)",
            actions: "Aktionen",
            showTrace: "Trace anzeigen",
            hideTrace: "Trace ausblenden",
            backMirror: "Zurück zu Mirror",
          },
          presence: {
            on: "Presence Mode ist aktiv",
            off: "Presence Mode ist nicht erforderlich",
            suggested: "Presence Mode empfohlen",
          },
        }
      : {
          labels: { I: "Irreversibility I", B: "Backup B", CG: "Gravity CG", PM: "Presence Mode" },
          ui: {
            title: "Cross-Scale Translator",
            subtitle: "Same numbers → meaning & actions across micro/meso/macro.",
            scale: "Scale",
            micro: "Micro (self)",
            meso: "Meso (org)",
            macro: "Macro (civilization)",
            actions: "Actions",
            showTrace: "Show trace",
            hideTrace: "Hide trace",
            backMirror: "Back to Mirror",
          },
          presence: {
            on: "Presence Mode is active",
            off: "No need to force Presence Mode",
            suggested: "Enter Presence Mode",
          },
        };

  // ---------- scale-specific meaning ----------
  const scaleLabel =
    scale === "micro"
      ? base.ui.micro
      : scale === "meso"
      ? base.ui.meso
      : base.ui.macro;

  const meaning: string[] = [];
  const actions: string[] = [];

  // “共通”骨架：band + corr
  const bandLine =
    lang === "zh"
      ? band === "high"
        ? "风险带：高（不可逆/引力占优）。"
        : band === "mid"
        ? "风险带：中（可推进，但要保留可逆子步）。"
        : "风险带：低（可修正窗口较宽）。"
      : lang === "de"
      ? band === "high"
        ? "Risikoband: hoch (Irreversibilität/Gravitation dominiert)."
        : band === "mid"
        ? "Risikoband: mittel (vorwärts, aber reversible Teilschritte)."
        : "Risikoband: niedrig (Korrekturfenster relativ breit)."
      : band === "high"
      ? "Risk band: high (irreversibility/gravity dominates)."
      : band === "mid"
      ? "Risk band: mid (move forward, keep reversible sub-steps)."
      : "Risk band: low (corrigibility window is wider).";

  const corrLine =
    lang === "zh"
      ? corr === "narrow"
        ? "可修正窗口：窄（先减速/拆分/保留退路）。"
        : corr === "mid"
        ? "可修正窗口：中（先试验，再承诺）。"
        : "可修正窗口：宽（仍建议保留 Plan B）。"
      : lang === "de"
      ? corr === "narrow"
        ? "Korrekturfenster: eng (Tempo senken / splitten / Exit sichern)."
        : corr === "mid"
        ? "Korrekturfenster: mittel (testen, dann committen)."
        : "Korrekturfenster: breit (Plan B trotzdem behalten)."
      : corr === "narrow"
      ? "Corrigibility window: narrow (slow down / split / secure exits)."
      : corr === "mid"
      ? "Corrigibility window: mid (trial first, then commit)."
      : "Corrigibility window: wide (still keep a Plan B).";

  meaning.push(bandLine, corrLine);

  // scale lens
  if (scale === "micro") {
    meaning.push(
      lang === "zh"
        ? "个人尺度：重点是“退出成本”与“心理锁定”（CG）。"
        : lang === "de"
        ? "Mikro: Fokus auf Exit-Kosten & mentale Bindung (CG)."
        : "Micro: focus on exit cost and psychological lock-in (CG)."
    );

    if (highI) actions.push(lang === "zh" ? "把决定拆成 2–3 个可逆子步，再进入下一步。" : lang === "de" ? "In 2–3 reversible Teilschritte zerlegen." : "Split into 2–3 reversible sub-steps.");
    if (lowB) actions.push(lang === "zh" ? "先补 Plan B：可撤退路径、时间窗、最低资源线。" : lang === "de" ? "Plan B zuerst: Exit-Pfad, Zeitfenster, Minimum-Line." : "Build Plan B first: exit path, time window, minimum line.");
    if (highCG) actions.push(lang === "zh" ? "降低引力：减少外部绑定、压缩承诺范围、延后公开承诺。" : lang === "de" ? "Gravitation senken: weniger Bindungen, kleiner commit, später öffentlich." : "Reduce gravity: fewer bindings, smaller commitment, delay public commitment.");
  }

  if (scale === "meso") {
    meaning.push(
      lang === "zh"
        ? "组织尺度：重点是“协同成本”与“制度性退出机制”。"
        : lang === "de"
        ? "Meso: Fokus auf Koordinationskosten & institutionelle Exits."
        : "Meso: focus on coordination cost and institutional exits."
    );

    if (highI) actions.push(lang === "zh" ? "设置决策闸门：里程碑+复盘点（可否撤回/调整）。" : lang === "de" ? "Decision-Gates: Meilensteine + Review-Punkte." : "Add decision gates: milestones + review points.");
    if (lowB) actions.push(lang === "zh" ? "建立备选：供应/人员/资金的替代通道，避免单点锁死。" : lang === "de" ? "Backups: alternative channels (supply/people/capital)." : "Create backups: alternative channels (supply/people/capital).");
    if (highCG) actions.push(lang === "zh" ? "降低组织引力：减少不可逆 KPI、降低沉没成本投入速度。" : lang === "de" ? "Org-Gravitation senken: weniger irreversible KPIs, langsamer investieren." : "Reduce org gravity: fewer irreversible KPIs, slow sunk-cost ramp.");
  }

  if (scale === "macro") {
    meaning.push(
      lang === "zh"
        ? "文明尺度：重点是“不可逆政策/制度变更”的回头机制。"
        : lang === "de"
        ? "Makro: Fokus auf Rückabwicklung bei irreversiblen System-Entscheidungen."
        : "Macro: focus on rollback mechanisms for irreversible system changes."
    );

    if (highI) actions.push(lang === "zh" ? "必须加入“可回头条款”：时间锁 + 公开复评 + 退出通道。" : lang === "de" ? "Rollback-Klausel: time-lock + public review + exit." : "Require rollback clause: time-lock + public review + exits.");
    if (lowB) actions.push(lang === "zh" ? "提升冗余：分散依赖、增强替代性（技术/能源/供应链）。" : lang === "de" ? "Redundanz erhöhen: Abhängigkeiten diversifizieren." : "Increase redundancy: diversify dependencies.");
    if (highCG) actions.push(lang === "zh" ? "抑制引力：防止“路径依赖”锁死未来选择集。" : lang === "de" ? "Gravitation dämpfen: Zukunfts-Optionen nicht zusperren." : "Dampen gravity: don’t lock the future option set.");
  }

  // ensure at least one action
  if (!actions.length) {
    actions.push(
      lang === "zh"
        ? "维持可修正：小步试验 + 明确退出阈值 + 保留备选。"
        : lang === "de"
        ? "Korrigierbar bleiben: kleine Tests + Exit-Schwellen + Backup."
        : "Stay corrigible: small trials + exit thresholds + backups."
    );
  }

  return {
    labels: base.labels,
    ui: base.ui,
    scaleLabel,
    headline:
      lang === "zh"
        ? "同一组数值，在不同尺度下意味着不同的风险与责任边界。"
        : lang === "de"
        ? "Gleiche Zahlen — unterschiedliche Risiken je Skala."
        : "Same numbers—different risks per scale.",
    meaning,
    actions,
    suggested: suggestPresence,
    presence: {
      on: base.presence.on,
      off: base.presence.off,
      suggested: base.presence.suggested,
    },
    trace: {
      scale,
      I,
      B,
      CG,
      PM,
      risk: band,
      corr,
      logic: {
        highI,
        lowB,
        highCG,
        suggestPresence,
      },
    },
  };
}

