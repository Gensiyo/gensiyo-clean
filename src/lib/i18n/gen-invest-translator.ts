// src/lib/i18n/gen-invest-translator.ts
import type { Lang } from "@/lib/lang";
import type { Allocation } from "@/lib/gen-invest/computeWeather";
import type { ClimateWeatherKind } from "@/lib/gen-invest/climateStorage";

export type Scale = "micro" | "meso" | "macro";

export type GenInvestInterpretation = {
  scaleLabel: string;
  headline: string;
  why: string[];
  whatToDo: string[];
  civilMapping: string; // “文明尺度映射句”
};

function scaleLabel(lang: Lang, s: Scale) {
  if (lang === "zh") return s === "micro" ? "Micro（个人）" : s === "meso" ? "Meso（组织）" : "Macro（文明）";
  if (lang === "de") return s === "micro" ? "Micro (Individuum)" : s === "meso" ? "Meso (Organisation)" : "Macro (Zivilisation)";
  return s === "micro" ? "Micro (self)" : s === "meso" ? "Meso (org)" : "Macro (civilization)";
}

function pick(lang: Lang, zh: string, de: string, en: string) {
  if (lang === "zh") return zh;
  if (lang === "de") return de;
  return en;
}

function dom(a: Allocation) {
  if (a.kernel >= a.world && a.kernel >= a.motion) return "kernel";
  if (a.motion >= a.world) return "motion";
  return "world";
}

function weatherName(lang: Lang, w: ClimateWeatherKind) {
  if (lang === "zh") return w === "clear" ? "晴" : w === "fog" ? "雾" : w === "storm" ? "风暴" : "干旱";
  if (lang === "de") return w === "clear" ? "Klar" : w === "fog" ? "Nebel" : w === "storm" ? "Sturm" : "Dürre";
  return w === "clear" ? "Clear" : w === "fog" ? "Fog" : w === "storm" ? "Storm" : "Drought";
}

/**
 * GEN-INVEST Translator (Cross-scale)
 * 输入：scale + μ + allocation + weather
 * 输出：解释层（why/whatToDo） + 文明尺度映射句
 */
export const GEN_INVEST_TRANSLATOR = {
  interpret(input: {
    lang: Lang;
    scale: Scale;
    mu: number; // 0..1 (viscosity)
    sustain: number; // 0..1 (sustained high mu proxy)
    allocation: Allocation;
    weather: ClimateWeatherKind;
    presenceActive?: boolean;
  }): GenInvestInterpretation {
    const { lang, scale, mu, sustain, allocation, weather, presenceActive } = input;

    const dominant = dom(allocation);
    const W = allocation.world;
    const M = allocation.motion;
    const K = allocation.kernel;

    const head = (() => {
      // 简单但有效：dominant + weather + μ
      if (weather === "storm" || weather === "drought") {
        return pick(
          lang,
          `时间气候：${weatherName(lang, weather)}。优先保留可修正窗口。`,
          `Zeitklima: ${weatherName(lang, weather)}. Korrigierbarkeit schützen.`,
          `Temporal Weather: ${weatherName(lang, weather)}. Protect corrigibility.`
        );
      }
      if (mu >= 0.66 || sustain >= 0.55) {
        return pick(
          lang,
          "时间粘度上升：修正变慢。请缩小步幅。",
          "Zeit-Viskosität steigt: Korrektur wird langsamer. Schritt verkleinern.",
          "Viscosity rising: correction slows. Shrink the step."
        );
      }
      return pick(
        lang,
        `主导场：${dominant === "kernel" ? "Kernel" : dominant === "motion" ? "Motion" : "World"}。可以推进，但保持可逆子步。`,
        `Dominant: ${dominant === "kernel" ? "Kernel" : dominant === "motion" ? "Motion" : "World"}. Voran, aber reversibel.`,
        `Dominant: ${dominant === "kernel" ? "Kernel" : dominant === "motion" ? "Motion" : "World"}. Proceed, but reversible.`
      );
    })();

    const why: string[] = [
      pick(lang, `μ=${Math.round(mu * 100)}（粘度）· sustain ${Math.round(sustain * 100)}（持续）`, `μ=${Math.round(mu * 100)} · sustain ${Math.round(sustain * 100)}`, `μ=${Math.round(mu * 100)} · sustain ${Math.round(sustain * 100)}`),
      pick(lang, `分配：World ${W} / Motion ${M} / Kernel ${K}`, `Allokation: World ${W} / Motion ${M} / Kernel ${K}`, `Allocation: World ${W} / Motion ${M} / Kernel ${K}`),
      presenceActive
        ? pick(lang, "Presence Mode 已启用：系统偏向“更稳、更慢、更可修正”。", "Presence aktiv: System wird „stabiler, langsamer, korrigierbarer“.", "Presence active: system becomes steadier/slower/more corrigible.")
        : pick(lang, "Presence Mode 未启用：若外部节奏逼迫，优先做可逆子步。", "Presence inaktiv: bei Druck zuerst reversible Teilschritte.", "Presence off: if tempo pushes, use reversible sub-steps first."),
    ];

    // whatToDo：按尺度给不同的“动作语言”
    const whatToDo: string[] =
      scale === "micro"
        ? [
            pick(lang, "把下一步缩成 24–72h 可撤回的子步。", "Nächster Schritt: 24–72h rücknehmbar.", "Next step: undoable within 24–72h."),
            pick(lang, "Kernel < 30 时：先恢复（睡眠/关系/自稳），再推进。", "Bei Kernel < 30: erst Erholung/Stabilität, dann Vortrieb.", "If Kernel < 30: recover/stabilize before pushing."),
            pick(lang, "风暴/干旱：暂停做大承诺（合同/公开承诺/一次投满）。", "Bei Sturm/Dürre: keine großen Commitments.", "Storm/drought: avoid big commitments."),
          ]
        : scale === "meso"
        ? [
            pick(lang, "把推进拆成“可审计里程碑”，每步都能回滚。", "Vortrieb in auditierbare Meilensteine, mit Rollback.", "Break into auditable milestones with rollback."),
            pick(lang, "Kernel 代表组织修复力：补足缓冲（人/钱/时间）。", "Kernel = Reparaturkraft: Puffer auffüllen.", "Kernel = repair capacity: refill buffers."),
            pick(lang, "μ 高：降低并行度，减少跨部门耦合。", "Bei hohem μ: Parallelität senken, Kopplung reduzieren.", "High μ: reduce parallelism and coupling."),
          ]
        : [
            pick(lang, "文明尺度：避免把短期动量变成长期锁定。", "Zivilisationsmaßstab: kurzfristiges Momentum nicht in Lock-in drehen.", "Civilization scale: don’t turn short momentum into long lock-in."),
            pick(lang, "Kernel 是社会自修复：信任/韧性/救济系统。", "Kernel = Selbstheilung: Vertrauen/Resilienz/Sicherung.", "Kernel = self-repair: trust/resilience/safety nets."),
            pick(lang, "μ 高：优先降摩擦（规则、透明度、纠错机制）。", "Bei hohem μ: Friktion senken (Regeln/Transparenz/Korrektur).", "High μ: reduce friction (rules/transparency/correction)."),
          ];

    const civilMapping =
      scale === "micro"
        ? pick(lang, "个人：时间 = 可修正窗口的带宽。", "Individuum: Zeit = Bandbreite für Korrektur.", "Self: time = bandwidth for corrigibility.")
        : scale === "meso"
        ? pick(lang, "组织：时间 = 协调摩擦与回滚能力。", "Organisation: Zeit = Koordinationsfriktion & Rollback-Fähigkeit.", "Org: time = coordination friction & rollback capacity.")
        : pick(lang, "文明：时间 = 制度纠错速度与不可逆风险暴露。", "Zivilisation: Zeit = Korrekturgeschwindigkeit & Irreversibilitäts-Exposition.", "Civilization: time = correction speed & exposure to irreversibility.");

    return {
      scaleLabel: scaleLabel(lang, scale),
      headline: head,
      why,
      whatToDo,
      civilMapping,
    };
  },
};

