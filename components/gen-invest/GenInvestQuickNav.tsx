"use client";

import { useMemo } from "react";
import type { Lang } from "@/lib/lang";
import { GEN_INVEST_ROUTES } from "@/lib/gen-invest/routing";

// 在按钮列表里加：
<Link href={GEN_INVEST_ROUTES.irmHub} className="...">
  IRM Hub
</Link>

type Props = {
  lang: Lang;
  className?: string;
};

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "Quick Nav",
      items: [
        {
          id: "prediction-dashboard",
          title: "Prediction Dashboard",
          desc: "测量“未来仍是否存在”：Ω / 窗口天数 / 状态带 / 原因",
          href: "/gen-invest/prediction-dashboard",
          chip: "IRM-06.2",
        },
        {
          id: "irreversibility-boundary",
          title: "Irreversibility Boundary",
          desc: "看见不可逆边界：锁定趋势、退出代价、预警信号",
          href: "/gen-invest/irreversibility-boundary",
          chip: "IB",
        },
        {
          id: "attention-field",
          title: "Attention Field",
          desc: "交互注意力场：分配 → μ → 天气 → 跨尺度解释",
          href: "/gen-invest/attention-field",
          chip: "Field",
        },
        {
          id: "irm-stack",
          title: "IRM Stack",
          desc: "战略镜子：从当下状态到可逆行动，避免被动量/成功绑架",
          href: "/mirror/cockpit",
          chip: "Mirror",
        },
      ],
    };
  }
  if (lang === "de") {
    return {
      title: "Quick Nav",
      items: [
        {
          id: "prediction-dashboard",
          title: "Prediction Dashboard",
          desc: "Misst, ob „Zukunft noch existiert“: Ω / Fenstertage / Status / Gründe",
          href: "/gen-invest/prediction-dashboard",
          chip: "IRM-06.2",
        },
        {
          id: "irreversibility-boundary",
          title: "Irreversibility Boundary",
          desc: "Irreversibilität sehen: Lock-in, Exit-Kosten, Frühwarnsignale",
          href: "/gen-invest/irreversibility-boundary",
          chip: "IB",
        },
        {
          id: "attention-field",
          title: "Attention Field",
          desc: "Interaktives Feld: Allokation → μ → Weather → Skalen-Übersetzung",
          href: "/gen-invest/attention-field",
          chip: "Field",
        },
        {
          id: "irm-stack",
          title: "IRM Stack",
          desc: "Strategischer Spiegel: Zustand → reversible Schritte, ohne Momentum-Falle",
          href: "/mirror/cockpit",
          chip: "Mirror",
        },
      ],
    };
  }
  return {
    title: "Quick Nav",
    items: [
      {
        id: "prediction-dashboard",
        title: "Prediction Dashboard",
        desc: "Measure whether “future still exists”: Ω / window days / band / reasons",
        href: "/gen-invest/prediction-dashboard",
        chip: "IRM-06.2",
      },
      {
        id: "irreversibility-boundary",
        title: "Irreversibility Boundary",
        desc: "See the boundary: lock-in dynamics, exit cost, early warning signals",
        href: "/gen-invest/irreversibility-boundary",
        chip: "IB",
      },
      {
        id: "attention-field",
        title: "Attention Field",
        desc: "Interactive field: allocation → μ → weather → cross-scale translation",
        href: "/gen-invest/attention-field",
        chip: "Field",
      },
      {
        id: "irm-stack",
        title: "IRM Stack",
        desc: "Strategic mirror: state → reversible steps, avoid success lock-in",
        href: "/mirror/cockpit",
        chip: "Mirror",
      },
    ],
  };
}

export default function GenInvestQuickNav({ lang, className }: Props) {
  const L = useMemo(() => t(lang), [lang]);

  return (
    <section className={["rounded-3xl border border-white/10 bg-black/40 p-6", className ?? ""].join(" ")}>
      <div className="text-xs font-semibold opacity-80">{L.title}</div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        {L.items.map((it) => (
          <a
            key={it.id}
            href={it.href}
            className="group rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
          >
<a
  href="/gen-invest/irm"
  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold hover:bg-white/10 transition"
>
  IRM Hub
</a>

              <div className="flex items-start justify-between gap-3">
              <div className="text-sm font-semibold opacity-90">{it.title}</div>
              <span className="rounded-full border border-white/10 bg-black/30 px-2 py-1 text-[10px] font-semibold opacity-80">
                {it.chip}
              </span>
            </div>
            <div className="mt-2 text-xs opacity-70 leading-relaxed">{it.desc}</div>
            <div className="mt-3 text-[11px] opacity-50 group-hover:opacity-70">Open →</div>
          </a>
        ))}
      </div>
    </section>
  );
}

