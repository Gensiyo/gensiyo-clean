"use client";

import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/lib/lang";
import { CockpitCard } from "@/components/cockpit/CockpitCard";
import { getHomeworkStats, onCockpitChange } from "@/lib/decision/cockpitBus";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "Sandbox · Homework",
      subtitleOpen: "现实回访待办：让系统学习现实。",
      subtitleNone: "暂无待办回访。",
      rightOpen: "待办",
      nextDue: "最近到期",
      cta: "进入作业列表",
    };
  }
  if (lang === "de") {
    return {
      title: "Sandbox · Homework",
      subtitleOpen: "Offene Follow-ups: damit das System Realität lernt.",
      subtitleNone: "Keine offenen Follow-ups.",
      rightOpen: "offen",
      nextDue: "nächste Fälligkeit",
      cta: "Zur Aufgabenliste",
    };
  }
  return {
    title: "Sandbox · Homework",
    subtitleOpen: "Open follow-ups: let the system learn reality.",
    subtitleNone: "No open follow-ups.",
    rightOpen: "open",
    nextDue: "next due",
    cta: "Open list",
  };
}

function fmt(ts?: number) {
  if (!ts) return "—";
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString();
}

export default function CockpitHomeworkSummary({ lang }: { lang: Lang }) {
  const L = useMemo(() => t(lang), [lang]);
  const [stats, setStats] = useState<{ openCount: number; nextDueTs?: number }>(() =>
    getHomeworkStats()
  );

  useEffect(() => {
    // 首次同步
    setStats(getHomeworkStats());

    // ✅ 订阅 storage 变化：Homework 保存后这里会立刻更新
    const off = onCockpitChange(() => {
      setStats(getHomeworkStats());
    });
    return off;
  }, []);

  const right =
    stats.openCount > 0 ? (
      <span>
        {L.rightOpen} {stats.openCount} · {L.nextDue} {fmt(stats.nextDueTs)}
      </span>
    ) : (
      <span>{L.subtitleNone}</span>
    );

  return (
    <CockpitCard
      title={L.title}
      subtitle={stats.openCount > 0 ? L.subtitleOpen : L.subtitleNone}
      href="/sandbox/homework"
      right={<span className="whitespace-nowrap">{right}</span>}
    >
      {stats.openCount > 0 ? L.cta : "—"}
    </CockpitCard>
  );
}

