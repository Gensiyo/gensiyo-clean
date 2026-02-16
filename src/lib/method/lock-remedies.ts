// src/lib/method/lock-remedies.ts
export type LockReason = "record" | "exit" | "thirdparty";
export type Lang = "en" | "de" | "zh";

export type Remedy = {
  id: string;
  title: string;
  desc: string;
  href: string;
  priority: number;
};

function uniqById(list: Remedy[]) {
  const m = new Map<string, Remedy>();
  for (const r of list) {
    const prev = m.get(r.id);
    if (!prev || r.priority < prev.priority) m.set(r.id, r);
  }
  return Array.from(m.values()).sort((a, b) => a.priority - b.priority);
}

export function parseLocks(lock: string | undefined | null): LockReason[] {
  if (!lock) return [];
  return lock
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((x): x is LockReason => x === "record" || x === "exit" || x === "thirdparty");
}

const TEXT = {
  en: {
    fixTitle: "Fix now (restore reversibility)",
    record: {
      title: "Repairability",
      desc: "Avoid permanent record. Keep reversibility before commitment.",
    },
    exit: {
      irm03Title: "IRM-03 · Boundary",
      irm03Desc: "Restore exit permission and boundary clarity before deciding.",
      repTitle: "Repairability",
      repDesc: "Raise thresholds until exit is safe.",
    },
    thirdparty: {
      costTitle: "Cost",
      costDesc: "Model second-order damage and externalized consequences.",
      clarityTitle: "Clarity",
      clarityDesc: "Name facts vs narratives; align responsibility with consequence.",
    },
    multi: {
      irm02Title: "IRM-02 · Cooling",
      irm02Desc: "Restore time and distance before optimization.",
    },
  },
  de: {
    fixTitle: "Jetzt stabilisieren (Reversibilität schützen)",
    record: {
      title: "Reparierbarkeit",
      desc: "Keine dauerhaften Spuren. Reversibilität vor Bindung sichern.",
    },
    exit: {
      irm03Title: "IRM-03 · Grenze",
      irm03Desc: "Ausstieg ermöglichen: Grenze und Exit-Recht zuerst klären.",
      repTitle: "Reparierbarkeit",
      repDesc: "Schwellen erhöhen, bis Exit sicher ist.",
    },
    thirdparty: {
      costTitle: "Kosten",
      costDesc: "Zweitordnungsfolgen und externalisierte Schäden modellieren.",
      clarityTitle: "Klarheit",
      clarityDesc: "Fakten vs Narrative trennen; Verantwortung an Konsequenz koppeln.",
    },
    multi: {
      irm02Title: "IRM-02 · Abkühlung",
      irm02Desc: "Zeit und Distanz wiederherstellen – vor Optimierung.",
    },
  },
  zh: {
    fixTitle: "先修复（恢复可逆性）",
    record: {
      title: "可修复性",
      desc: "避免“永久记录/公开立场”。在承诺之前保留可逆性。",
    },
    exit: {
      irm03Title: "IRM-03 · 边界",
      irm03Desc: "先恢复离开许可：把边界与退出权说清楚。",
      repTitle: "可修复性",
      repDesc: "在退出不安全时，提高阈值，拒绝锁定。",
    },
    thirdparty: {
      costTitle: "代价",
      costDesc: "建模次生伤害与外部化后果（谁在承担）。",
      clarityTitle: "清晰",
      clarityDesc: "区分事实与叙事；让责任与后果对齐。",
    },
    multi: {
      irm02Title: "IRM-02 · 冷却",
      irm02Desc: "先恢复时间与距离，再进入优化。",
    },
  },
} as const;

export function getRemedies(params: {
  locks: LockReason[];
  lang?: Lang; // ✅ new
  from?: string;
  cooled?: boolean;
  boundary?: boolean;
}): Remedy[] {
  const { locks, lang = "en" } = params;
  const T = TEXT[lang] ?? TEXT.en;

  const out: Remedy[] = [];

  // record: permanent record / public stance
  if (locks.includes("record")) {
    out.push({
      id: "repairability",
      title: T.record.title,
      desc: T.record.desc,
      href: "/method/c3r/repairability",
      priority: 1,
    });
  }

  // exit: exit permission unclear/punished
  if (locks.includes("exit")) {
    out.push({
      id: "irm-03",
      title: T.exit.irm03Title,
      desc: T.exit.irm03Desc,
      href: "/mirror/irm-03",
      priority: 0,
    });
    out.push({
      id: "repairability",
      title: T.exit.repTitle,
      desc: T.exit.repDesc,
      href: "/method/c3r/repairability",
      priority: 1,
    });
  }

  // thirdparty: others pay irreversibly
  if (locks.includes("thirdparty")) {
    out.push({
      id: "cost",
      title: T.thirdparty.costTitle,
      desc: T.thirdparty.costDesc,
      href: "/method/c3r/cost",
      priority: 2,
    });
    out.push({
      id: "clarity",
      title: T.thirdparty.clarityTitle,
      desc: T.thirdparty.clarityDesc,
      href: "/method/c3r/clarity",
      priority: 3,
    });
  }

  // If multiple locks -> add a cooling option
  if (locks.length >= 2) {
    out.push({
      id: "irm-02",
      title: T.multi.irm02Title,
      desc: T.multi.irm02Desc,
      href: "/mirror/irm-02",
      priority: 0.5,
    });
  }

  return uniqById(out);
}

export function getFixTitle(lang: Lang) {
  return (TEXT[lang] ?? TEXT.en).fixTitle;
}
