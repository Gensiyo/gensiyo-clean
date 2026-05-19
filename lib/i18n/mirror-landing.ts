// src/lib/i18n/mirror-landing.ts
import type { Lang } from "@/lib/mdx";

export type MirrorTile = {
  title: string;
  desc: string;
  href: string;
  badge?: string;
};

export type MirrorLandingDict = {
  pageTitle: string;
  pageSubtitle: string;

  tiles: MirrorTile[];
};

const EN: MirrorLandingDict = {
  pageTitle: "Mirror",
  pageSubtitle: "Before irreversible steps: check conditions, not people.",
  tiles: [
    {
      title: "IRM-01 · Decision Condition Check",
      desc: "2–3 minutes. Status only. No scoring shown.",
      href: "/mirror/irm-01",
      badge: "Start",
    },
    {
      title: "IRM-02 · Cooling Layer",
      desc: "Reduce urgency before anything becomes locked in.",
      href: "/mirror/irm-02",
    },
    {
      title: "IRM-03 · Boundary & Exit Check",
      desc: "If leaving is punished, reversibility is shrinking.",
      href: "/mirror/irm-03",
    },
  ],
};

const DE: MirrorLandingDict = {
  pageTitle: "Mirror",
  pageSubtitle: "Vor irreversiblen Schritten: Bedingungen prüfen — nicht Personen.",
  tiles: [
    {
      title: "IRM-01 · Entscheidungsbedingungs-Check",
      desc: "2–3 Minuten. Nur Status. Keine Scores.",
      href: "/mirror/irm-01",
      badge: "Start",
    },
    {
      title: "IRM-02 · Cooling Layer",
      desc: "Dringlichkeit senken, bevor etwas festgeschrieben wird.",
      href: "/mirror/irm-02",
    },
    {
      title: "IRM-03 · Grenze & Exit-Check",
      desc: "Wenn Ausstieg bestraft wird, schrumpft Reversibilität.",
      href: "/mirror/irm-03",
    },
  ],
};

const ZH: MirrorLandingDict = {
  pageTitle: "Mirror",
  pageSubtitle: "在不可逆步骤之前：检查“条件”，而不是评判“人”。",
  tiles: [
    {
      title: "IRM-01 · 决策条件检查",
      desc: "2–3 分钟。仅状态提示，不显示分数。",
      href: "/mirror/irm-01",
      badge: "开始",
    },
    {
      title: "IRM-02 · 不可逆冷却层",
      desc: "在任何“锁定”发生之前，先降低紧迫感。",
      href: "/mirror/irm-02",
    },
    {
      title: "IRM-03 · 边界与离开许可检查",
      desc: "当离开会被惩罚，可逆性就在收缩。",
      href: "/mirror/irm-03",
    },
  ],
};

export function getMirrorLandingDict(lang: Lang): MirrorLandingDict {
  if (lang === "de") return DE;
  if (lang === "zh") return ZH;
  return EN;
}

