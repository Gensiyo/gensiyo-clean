// src/lib/mirror/irm01Translator.ts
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
 * IRM-01 payload: 允许任意结构，只要你能提供几个关键值
 * 推荐字段（如果你 check 里已有就会自动显示）：
 * - driver (0..1) / attraction (0..1) / urgency (0..1)
 */
export function interpretIRM01({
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
      title: "IRM-01",
      headline: pick(lang, "请先完成检测", "Bitte zuerst prüfen", "Run the check first"),
      subtitle: pick(lang, "完成后会生成可锁定到 Cockpit 的结果。", "Danach kannst du das Ergebnis ins Cockpit locken.", "Then you can lock the result into the cockpit."),
      actions: [pick(lang, "返回 IRM-01 检测页重新开始。", "Zur IRM-01 Check-Seite zurück.", "Go back to IRM-01 check.")],
    };
  }

  const driver = payload?.driver ?? payload?.attraction ?? payload?.phi ?? 0;
  const urgency = payload?.urgency ?? payload?.speed ?? 0;
  const clarity = payload?.clarity ?? payload?.meta ?? payload?.stability ?? 0;

  const tags: string[] = [];
  if (n01(driver) >= 0.7) tags.push(pick(lang, "牵引强", "starker Zug", "strong pull"));
  if (n01(urgency) >= 0.7) tags.push(pick(lang, "节奏快", "hohes Tempo", "high tempo"));
  if (n01(clarity) <= 0.35) tags.push(pick(lang, "清晰度不足", "zu wenig Klarheit", "low clarity"));

  return {
    title: "IRM-01",
    headline: pick(lang, "决策驱动力已可见", "Entscheidungs-Treiber sichtbar", "Decision driver visible"),
    subtitle: pick(
      lang,
      "它不告诉你该做什么，只告诉你：当前是什么在牵引你。",
      "Es sagt nicht, was du tun sollst – nur, was dich gerade zieht.",
      "It doesn’t tell you what to do—only what is pulling you right now."
    ),
    chips: { tags },
    metrics: [
      { label: pick(lang, "牵引强度（∇Φ）", "Zugstärke (∇Φ)", "Pull strength (∇Φ)"), value: pct01(driver) },
      { label: pick(lang, "紧迫度", "Dringlichkeit", "Urgency"), value: pct01(urgency) },
      { label: pick(lang, "清晰度/元认知", "Klarheit/Meta", "Clarity/Meta"), value: pct01(clarity) },
    ],
    actions: [
      pick(lang, "把驱动力写成一句话：我想要X，是因为Y。", "Schreibe den Treiber als Satz: Ich will X, weil Y.", "Write it as one line: I want X because Y."),
      pick(lang, "如果节奏很快：先把决定拆成可逆子步。", "Wenn Tempo hoch: in reversible Teilschritte zerlegen.", "If tempo is high: split into reversible sub-steps."),
    ],
  };
}

