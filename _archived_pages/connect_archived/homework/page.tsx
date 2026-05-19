"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { getModule } from "@/lib/decision/cockpitBus";
import { useState, useEffect } from "react";

const content = {
  zh: {
    title: "Homework — 行动作业",
    subtitle: "评估后的实践与追踪",
    hw01: {
      title: "Homework-01 — 综合评估",
      desc: "完整的认知资本健康检测（12题问卷 + 2个开放问题）",
      includes: "包含 IRM-01、IRM-02、IRM-03",
      status: {
        notStarted: "未开始",
        inProgress: "进行中",
        completed: "已完成"
      },
      action: "开始评估"
    },
    hw02: {
      title: "Homework-02 — IRM-04 回访",
      desc: "7-14天后回访，检查不可逆决策执行情况",
      locked: "完成 Homework-01 后解锁",
      action: "查看回访"
    }
  },
  
  en: {
    title: "Homework — Action Assignments",
    subtitle: "Practice and tracking after assessment",
    hw01: {
      title: "Homework-01 — Comprehensive Assessment",
      desc: "Complete cognitive capital health check (12 questions + 2 open questions)",
      includes: "Includes IRM-01, IRM-02, IRM-03",
      status: {
        notStarted: "Not Started",
        inProgress: "In Progress",
        completed: "Completed"
      },
      action: "Start Assessment"
    },
    hw02: {
      title: "Homework-02 — IRM-04 Follow-up",
      desc: "7-14 day follow-up to check irreversible decision execution",
      locked: "Unlock after completing Homework-01",
      action: "View Follow-up"
    }
  },
  
  de: {
    title: "Homework — Handlungsaufgaben",
    subtitle: "Praxis und Verfolgung nach Bewertung",
    hw01: {
      title: "Homework-01 — Umfassende Bewertung",
      desc: "Vollständige kognitive Kapitalgesundheitsprüfung (12 Fragen + 2 offene Fragen)",
      includes: "Beinhaltet IRM-01, IRM-02, IRM-03",
      status: {
        notStarted: "Nicht gestartet",
        inProgress: "In Bearbeitung",
        completed: "Abgeschlossen"
      },
      action: "Bewertung starten"
    },
    hw02: {
      title: "Homework-02 — IRM-04 Nachverfolgung",
      desc: "7-14 Tage Nachverfolgung zur Überprüfung der Ausführung irreversibler Entscheidungen",
      locked: "Nach Abschluss von Homework-01 freischalten",
      action: "Nachverfolgung ansehen"
    }
  }
};

export default function HomeworkPage() {
  const { lang } = useLang();
  const t = content[lang];
  
  const [hw01Status, setHw01Status] = useState<"notStarted" | "inProgress" | "completed">("notStarted");
  const [hw02Unlocked, setHw02Unlocked] = useState(false);

  useEffect(() => {
    // Check Homework-01 status
    const hw01Module = getModule("homework01");
    if (hw01Module?.locked) {
      setHw01Status("completed");
      setHw02Unlocked(true);
    } else if (hw01Module?.payload) {
      setHw01Status("inProgress");
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <div className="text-6xl mb-6">📋</div>
          <h1 className="text-4xl font-light mb-4">{t.title}</h1>
          <p className="text-xl text-slate-400">{t.subtitle}</p>
        </div>

        <div className="space-y-6">
          
          {/* Homework-01 */}
          <div className="rounded-2xl border-2 border-cyan-500/50 bg-cyan-500/5 p-8">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-2xl font-light mb-2">{t.hw01.title}</h2>
                <p className="text-slate-300 mb-2">{t.hw01.desc}</p>
                <p className="text-sm text-cyan-400">{t.hw01.includes}</p>
              </div>
              <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                hw01Status === "completed" ? "bg-green-500/20 text-green-400" :
                hw01Status === "inProgress" ? "bg-amber-500/20 text-amber-400" :
                "bg-slate-500/20 text-slate-400"
              }`}>
                {t.hw01.status[hw01Status]}
              </div>
            </div>
            
            <Link
              href="/connect/homework/homework-01"
              className="inline-block px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium transition-colors"
            >
              {t.hw01.action}
            </Link>
          </div>

          {/* Homework-02 */}
          <div className={`rounded-2xl border-2 p-8 ${
            hw02Unlocked 
              ? "border-purple-500/50 bg-purple-500/5" 
              : "border-slate-700 bg-slate-800/20 opacity-50"
          }`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-2xl font-light mb-2">{t.hw02.title}</h2>
                <p className="text-slate-300 mb-2">{t.hw02.desc}</p>
                {!hw02Unlocked && (
                  <p className="text-sm text-slate-500">🔒 {t.hw02.locked}</p>
                )}
              </div>
            </div>
            
            {hw02Unlocked ? (
              <Link
                href="/connect/homework/homework-02"
                className="inline-block px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium transition-colors"
              >
                {t.hw02.action}
              </Link>
            ) : (
              <button
                disabled
                className="inline-block px-6 py-3 rounded-xl bg-slate-700 text-slate-500 font-medium cursor-not-allowed"
              >
                {t.hw02.action}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
