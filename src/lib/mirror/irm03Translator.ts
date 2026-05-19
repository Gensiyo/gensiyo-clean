// src/lib/mirror/irm03Translator.ts
import type { Lang } from "@/lib/lang";
import type { MirrorInterpretation } from "@/lib/mirror/translatorTypes";

function pick(lang: Lang, zh: string, de: string, en: string) {
  if (lang === "zh") return zh;
  if (lang === "de") return de;
  return en;
}

function n01(v: unknown) {
  const n = typeof v === "number" ? v : typeof v === "string" ? Number(v) : 0;
  if (!isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}
function pct01(v: unknown) {
  return `${Math.round(n01(v) * 100)}/100`;
}

/**
 * 推荐字段：
 * - stability (0..1)
 * - impulsiveRisk (0..1)
 * - projectionRisk (0..1)
 */
export function interpretIRM03({
  lang,
  payload,
  locked,
}: {
  lang: Lang;
  payload: any;
  locked: boolean;
}): MirrorInterpretation {
  if (!locked) {
    return {
      title: "IRM-03",
      headline: pick(lang, "请先完成检测", "Bitte zuerst prüfen", "Run the check first"),
      subtitle: pick(lang, "完成后会生成可锁定到 Cockpit 的结果。", "Danach kannst du das Ergebnis ins Cockpit locken.", "Then you can lock the result into the cockpit."),
    };
  }

  const stability = payload?.stability ?? payload?.dot ?? payload?.clarity ?? 0;
  const impulsive = payload?.impulsiveRisk ?? payload?.impulse ?? 0;
  const projection = payload?.projectionRisk ?? payload?.projection ?? 0;

  const tags: string[] = [];
  if (n01(stability) >= 0.7) tags.push(pick(lang, "稳定", "stabil", "stable"));
  if (n01(impulsive) >= 0.6) tags.push(pick(lang, "冲动风险", "Impuls-Risiko", "impulsive risk"));
  if (n01(projection) >= 0.6) tags.push(pick(lang, "投射风险", "Projektions-Risiko", "projection risk"));

  return {
    title: "IRM-03",
    headline: pick(lang, "当前状态是否支持不可逆行动？", "Trägt dein Zustand Irreversibles?", "Does your state support irreversible action?"),
    subtitle: pick(
      lang,
      "不是“你对不对”，而是“你现在稳不稳”。",
      "Nicht „richtig/falsch“, sondern „stabil/instabil“.",
      "Not right/wrong—stable/unstable."
    ),
    chips: { tags },
    metrics: [
      { label: pick(lang, "稳定性（●）", "Stabilität (●)", "Stability (●)"), value: pct01(stability) },
      { label: pick(lang, "冲动风险", "Impuls-Risiko", "Impulsive risk"), value: pct01(impulsive) },
      { label: pick(lang, "投射风险", "Projektions-Risiko", "Projection risk"), value: pct01(projection) },
    ],
    actions: [
      pick(lang, "如果风险高：先降强度，再做决定。", "Wenn Risiko hoch: Intensität senken, dann entscheiden.", "If risk is high: lower intensity first, then decide."),
      pick(lang, "把下一步变成可撤回：给自己一个退出点。", "Mach den nächsten Schritt rücknehmbar: Exit-Punkt setzen.", "Make next step reversible: define an exit point."),
    ],
  };
}

