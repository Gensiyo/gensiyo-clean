// src/lib/i18n/translator.ts
import type { Lang } from "@/lib/lang";

export type Scale = "micro" | "meso" | "macro";

export type IRM04Vector = {
  I: number;      // 0..1
  B: number;      // 0..1
  CG: number;     // 0..1
  presence: boolean;
};

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

export function translateIRM04(input: { lang: Lang; scale: Scale; v: IRM04Vector }) {
  const { lang, scale } = input;
  const I = clamp01(input.v.I);
  const B = clamp01(input.v.B);
  const CG = clamp01(input.v.CG);
  const presence = !!input.v.presence;

  // scale → 更保守的阈值（macro 最保守）
  const th =
    scale === "macro"
      ? { cg: 0.55, i: 0.55, b: 0.45 }
      : scale === "meso"
      ? { cg: 0.60, i: 0.60, b: 0.40 }
      : { cg: 0.65, i: 0.65, b: 0.35 };

  const strong = CG >= th.cg || (I >= th.i && B <= th.b);
  const level = strong ? "high" : presence ? "mid" : "low";

  const dict =
    lang === "zh"
      ? {
          title: "跨尺度翻译：不可逆性 → 可修正窗口",
          fields: {
            I: { name: "不可逆强度", hint: "越高越难撤回" },
            B: { name: "备选余量", hint: "越高越可回头" },
            CG: { name: "认知引力", hint: "越高越难退出" },
          },
          presenceLine: strong ? "建议进入 Presence Mode" : "目前不必强制 Presence Mode",
          ruleText:
            level === "high"
              ? "高风险：以“可逆子步 + 暂停窗口”推进。"
              : level === "mid"
              ? "中等：保持在场，避免加速承诺。"
              : "低：可以推进，但保留可修正步骤。",
        }
      : lang === "de"
      ? {
          title: "Skalen-Übersetzer: Irreversibilität → Korrigierbarkeit",
          fields: {
            I: { name: "Irreversibilität", hint: "hoch = schwer rückgängig" },
            B: { name: "Backup-Raum", hint: "hoch = mehr Optionen" },
            CG: { name: "Kognitive Gravitation", hint: "hoch = schwerer Exit" },
          },
          presenceLine: strong ? "Presence Mode empfohlen" : "Presence Mode nicht zwingend",
          ruleText:
            level === "high"
              ? "Hoch: reversible Teil-Schritte + Pause-Fenster."
              : level === "mid"
              ? "Mittel: präsent bleiben, kein Commit-Speed."
              : "Niedrig: weitergehen, aber korrigierbar bleiben.",
        }
      : {
          title: "Cross-scale Translator: Irreversibility → Corrigibility Window",
          fields: {
            I: { name: "Irreversibility", hint: "higher = harder to undo" },
            B: { name: "Backup Space", hint: "higher = more options" },
            CG: { name: "Cognitive Gravity", hint: "higher = harder to exit" },
          },
          presenceLine: strong ? "Presence Mode suggested" : "Presence Mode not required",
          ruleText:
            level === "high"
              ? "High: reversible sub-steps + pause window."
              : level === "mid"
              ? "Mid: stay present, avoid speeding up commitment."
              : "Low: proceed, keep corrigibility.",
        };

  return {
    title: dict.title,
    fields: {
      I: { name: dict.fields.I.name, hint: dict.fields.I.hint },
      B: { name: dict.fields.B.name, hint: dict.fields.B.hint },
      CG: { name: dict.fields.CG.name, hint: dict.fields.CG.hint },
    },
    presenceLine: dict.presenceLine,
    ruleText: dict.ruleText,
  };
}

