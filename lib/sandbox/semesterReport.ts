import type { Lang } from "@/lib/lang";

export type RealityWeather = "clear" | "fog" | "storm" | "drought";

export type TranscriptEntry = {
  ts: number;
  sentence: string;
  weather?: RealityWeather | string;
  muDown?: number;   // 0..1
  omegaUp?: number;  // 0..1
  tags?: string[];
};

export type Thresholds = {
  minEntries: number;            // 至少多少条回访才出“学期结论”
  muDownGood: number;            // μ下降的“良好”阈值
  omegaUpGood: number;           // Ω上升的“良好”阈值
  droughtWarnShare: number;      // drought 占比超过就提示风险
  stormWarnShare: number;        // storm 占比超过就提示风险
};

export const DEFAULT_THRESHOLDS: Thresholds = {
  minEntries: 4,
  muDownGood: 0.55,
  omegaUpGood: 0.55,
  droughtWarnShare: 0.25,
  stormWarnShare: 0.35,
};

function clamp01(x: any) {
  const n = Number(x);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

function pick(lang: Lang, zh: string, de: string, en: string) {
  if (lang === "zh") return zh;
  if (lang === "de") return de;
  return en;
}

function modeWeather(entries: TranscriptEntry[]) {
  const m: Record<string, number> = {};
  for (const e of entries) {
    const w = (e.weather as string) || "—";
    m[w] = (m[w] ?? 0) + 1;
  }
  return Object.entries(m).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
}

function share(entries: TranscriptEntry[], w: string) {
  if (!entries.length) return 0;
  const c = entries.filter((e) => (e.weather as string) === w).length;
  return c / entries.length;
}

export function buildSemesterReport(lang: Lang, entries: TranscriptEntry[], thresholds = DEFAULT_THRESHOLDS) {
  const n = entries.length;
  const avgMuDown = n ? entries.reduce((s, e) => s + clamp01(e.muDown), 0) / n : 0;
  const avgOmegaUp = n ? entries.reduce((s, e) => s + clamp01(e.omegaUp), 0) / n : 0;

  const dominantWeather = modeWeather(entries);
  const droughtShare = share(entries, "drought");
  const stormShare = share(entries, "storm");

  const alerts: string[] = [];

  if (n < thresholds.minEntries) {
    alerts.push(
      pick(
        lang,
        `记录不足：至少需要 ${thresholds.minEntries} 次现实回访，才能形成稳定的“学期判断”。`,
        `Zu wenig Daten: Mindestens ${thresholds.minEntries} Reality-Check-ins für ein stabiles Semester-Urteil.`,
        `Not enough data: need at least ${thresholds.minEntries} reality check-ins for a stable semester view.`
      )
    );
  }

  if (droughtShare >= thresholds.droughtWarnShare) {
    alerts.push(
      pick(
        lang,
        "警示：drought 出现偏多。说明资源/方向可能在长期消耗，建议先降耦合再行动。",
        "Warnung: Zu viel drought. Möglicherweise langfristiger Ressourcen-/Richtungsverlust — erst Kopplung senken.",
        "Warning: drought too frequent. Possible long-term drain—reduce coupling before acting."
      )
    );
  }

  if (stormShare >= thresholds.stormWarnShare) {
    alerts.push(
      pick(
        lang,
        "警示：storm 占比较高。说明阻力大且波动多，建议把大决策拆成可逆子步。",
        "Warnung: Hoher storm-Anteil. Viel Widerstand/Volatilität — Entscheidungen in reversible Schritte zerlegen.",
        "Warning: storm too frequent. High resistance/volatility—split decisions into reversible steps."
      )
    );
  }

  // 一句“学期总结”（不夸大、偏务实）
  const line =
    n >= thresholds.minEntries
      ? (() => {
          const muOK = avgMuDown >= thresholds.muDownGood;
          const omegaOK = avgOmegaUp >= thresholds.omegaUpGood;

          if (muOK && omegaOK) {
            return pick(
              lang,
              "这一学期：你在压力下降的同时扩大了选择空间——决策韧性在增长。",
              "Dieses Semester: Weniger Druck bei größerem Handlungsspielraum — Entscheidungsresilienz wächst.",
              "This semester: pressure fell while optionality grew—decision resilience improved."
            );
          }
          if (muOK && !omegaOK) {
            return pick(
              lang,
              "这一学期：你更稳了（μ下降），但选择空间扩张不足——下一步要做的是增加备选与退出点。",
              "Dieses Semester: Stabiler (μ↓), aber optionality wächst zu wenig — mehr Backups/Exit-Punkte.",
              "This semester: more stable (μ↓) but optionality didn’t expand—add backups and exits."
            );
          }
          if (!muOK && omegaOK) {
            return pick(
              lang,
              "这一学期：你在扩张选择空间（Ω↑），但压力未同步下降——要优先做节奏与边界管理。",
              "Dieses Semester: Optionality wächst (Ω↑), aber Druck sinkt nicht — Tempo/Grenzen priorisieren.",
              "This semester: optionality grew (Ω↑) but pressure didn’t drop—prioritize tempo and boundaries."
            );
          }
          return pick(
            lang,
            "这一学期：现实阻力偏大，且稳定性不足——先把决定拆成可逆子步，再追求结果。",
            "Dieses Semester: Hoher Realitätswiderstand & geringe Stabilität — erst reversibel handeln, dann Ergebnis.",
            "This semester: high resistance & low stability—act reversibly first, then optimize outcomes."
          );
        })()
      : pick(lang, "这一学期：先继续积累现实回访，让趋势变得可靠。", "Dieses Semester: mehr Check-ins sammeln.", "This semester: collect more check-ins for a reliable trend.");

  return {
    n,
    avgMuDown,
    avgOmegaUp,
    dominantWeather,
    droughtShare,
    stormShare,
    alerts,
    line,
  };
}

