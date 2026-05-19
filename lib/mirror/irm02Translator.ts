// src/lib/mirror/irm02Translator.ts
import type { Lang } from "@/lib/lang";
import { pick, pct01, type MirrorInterpretation } from "@/lib/mirror/translatorTypes";
import type { IRM02PayloadV1 } from "@/lib/mirror/payloadSchemas";

export function interpretIRM02(input: { lang: Lang; payload: IRM02PayloadV1 | null; locked: boolean }): MirrorInterpretation {
  const { lang, payload, locked } = input;

  if (!locked || !payload || payload.schemaVersion !== 1) {
    return {
      module: "irm02",
      title: "IRM-02",
      headline: pick(lang, "尚未锁定：先完成 IRM-02 检测。", "Noch nicht gelockt: IRM-02 zuerst.", "Not locked: run IRM-02 first."),
      subtitle: pick(lang, "识别复杂性、压力与外部扭曲源（Σ）。", "Komplexität/Druck/Verzerrung (Σ).", "Detect complexity/pressure/distortion (Σ)."),
      metrics: [],
      actions: [pick(lang, "返回 Mirror → 打开 IRM-02", "Zurück → IRM-02", "Back → IRM-02")],
      chips: { tags: [pick(lang, "未锁定", "nicht gelockt", "unlocked")] },
    };
  }

  return {
    module: "irm02",
    title: "IRM-02",
    headline: pick(lang, "环境已可见：降低耦合与信息扭曲。", "Umfeld sichtbar: Kopplung/Verzerrung senken.", "Environment visible: reduce coupling & distortion."),
    subtitle: pick(lang, "环境项决定修正成本，不是道德判断。", "Korrekturkosten, kein Moralurteil.", "Correction cost, not moral judgment."),
    metrics: [
      { label: pick(lang, "复杂性", "Komplexität", "Complexity"), value: pct01(payload.complexity) },
      { label: pick(lang, "压力", "Druck", "Pressure"), value: pct01(payload.pressure) },
      { label: pick(lang, "扭曲源", "Verzerrung", "Distortion"), value: pct01(payload.distortion) },
      { label: pick(lang, "噪声", "Rauschen", "Noise"), value: pct01(payload.noise) },
      { label: pick(lang, "不确定性", "Unsicherheit", "Uncertainty"), value: pct01(payload.uncertainty) },
      { label: pick(lang, "环境风险", "Umfeldrisiko", "Environment risk"), value: pct01(payload.environmentRisk) },
    ],
    actions: [
      pick(lang, "把不确定性写成 3 个可验证问题。", "3 prüfbare Fragen formulieren.", "Write 3 testable questions."),
      pick(lang, "扭曲/噪声高：延迟不可逆承诺。", "Bei Verzerrung/Rauschen: Commitment verzögern.", "High distortion/noise: delay irreversible commitment."),
    ],
    chips: { tags: [pick(lang, "环境", "Umfeld", "environment")] },
  };
}

