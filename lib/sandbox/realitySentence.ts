import type { Lang } from "@/lib/lang";

export type RealityWeather = "clear" | "fog" | "storm" | "drought";

export type RealityInputs = {
  improved: number; // 0..1
  muDown: number;   // 0..1
  omegaUp: number;  // 0..1
  vector?: { I?: number; B?: number; CG?: number; PM?: number; scale?: string };
};

export type Profile = {
  n: number;
  streak: number;
  avgMuDown: number;
  avgOmegaUp: number;
  dominantWeather?: RealityWeather;
};

function clamp01(x: any) {
  const n = Number(x);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

export function computeWeather(score: number): RealityWeather {
  if (score >= 0.7) return "clear";
  if (score >= 0.45) return "fog";
  if (score >= 0.25) return "storm";
  return "drought";
}

function pick(lang: Lang, zh: string, de: string, en: string) {
  if (lang === "zh") return zh;
  if (lang === "de") return de;
  return en;
}

function band(x: number) {
  if (x >= 0.7) return "high";
  if (x >= 0.45) return "mid";
  return "low";
}

function ifThen(lang: Lang, v: RealityInputs["vector"]) {
  const I = clamp01(v?.I);
  const B = clamp01(v?.B);
  const CG = clamp01(v?.CG);
  const PM = !!(v?.PM && Number(v?.PM) > 0);

  // 最小规则：按 IRM-04 的典型风险形态给一个 if-then
  if (I >= 0.6 && B <= 0.35) {
    return pick(
      lang,
      "如果出现推进压力，就先把决定拆成可逆子步，再承诺下一步。",
      "Wenn Druck entsteht, zerlege in reversible Teilschritte, dann committe den nächsten Schritt.",
      "If pressure rises, split into reversible sub-steps before committing."
    );
  }
  if (CG >= 0.6) {
    return pick(
      lang,
      "如果你发现自己难以退出，就先降低耦合：时间/金钱/身份至少先松一项。",
      "Wenn Exit schwer wird, senke Kopplung: Zeit/Geld/Identität mindestens eine lockern.",
      "If exit feels hard, reduce coupling: loosen time/money/identity at least one."
    );
  }
  if (!PM) {
    return pick(
      lang,
      "如果节奏开始加快，就进入 Presence：暂停 10 分钟再决定。",
      "Wenn Tempo steigt, gehe in Presence: 10 Minuten Pause vor der Entscheidung.",
      "If tempo accelerates, enter Presence: pause 10 minutes before deciding."
    );
  }
  return pick(
    lang,
    "如果你不确定，就先写出一个可测的“现实指标”，再行动。",
    "Wenn unsicher, formuliere zuerst einen messbaren Realitätsindikator, dann handeln.",
    "If uncertain, define a measurable reality indicator before acting."
  );
}

export function generateRealitySentence(lang: Lang, input: RealityInputs, profile?: Profile) {
  const improved = clamp01(input.improved);
  const muDown = clamp01(input.muDown);
  const omegaUp = clamp01(input.omegaUp);

  const score = (improved + muDown + omegaUp) / 3;
  const weather = computeWeather(score);

  // 自适应：streak 越高，句子越“简”，越少解释
  const streak = profile?.streak ?? 0;
  const concise = streak >= 6;

  const muText =
    band(muDown) === "high"
      ? pick(lang, "μ 明显下降", "μ klar gesunken", "μ clearly down")
      : band(muDown) === "mid"
      ? pick(lang, "μ 小幅下降", "μ leicht gesunken", "μ slightly down")
      : pick(lang, "μ 未下降", "μ nicht gesunken", "μ not down");

  const omegaText =
    band(omegaUp) === "high"
      ? pick(lang, "Ω 明显扩大", "Ω deutlich größer", "Ω expanded")
      : band(omegaUp) === "mid"
      ? pick(lang, "Ω 略扩大", "Ω etwas größer", "Ω slightly wider")
      : pick(lang, "Ω 未扩大", "Ω nicht größer", "Ω not wider");

  const wText =
    weather === "clear"
      ? pick(lang, "Clear", "Klar", "Clear")
      : weather === "fog"
      ? pick(lang, "Fog", "Nebel", "Fog")
      : weather === "storm"
      ? pick(lang, "Storm", "Sturm", "Storm")
      : pick(lang, "Drought", "Dürre", "Drought");

  const tail = ifThen(lang, input.vector);

  const sentence = concise
    ? `${wText} · ${muText}，${omegaText}。${tail}`
    : `${wText} · 现实反馈：${muText}，${omegaText}。下一步：${tail}`;

  const tags = [
    `weather:${weather}`,
    `mu:${band(muDown)}`,
    `omega:${band(omegaUp)}`,
    streak >= 6 ? "voice:internalized" : "voice:coach",
  ];

  return { weather, score, sentence, tags };
}

