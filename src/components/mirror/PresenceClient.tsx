"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/lang";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";
import { readCockpit, upsertContext } from "@/lib/mirror/cockpitStorage";

function t(lang: Lang) {
  if (lang === "zh")
    return {
      title: "Presence Mode（在场模式）",
      subtitle:
        "这是一个安静的运行时：在不可逆之前，把注意力从结果拉回到条件与选择。",
      breath: "30 秒呼吸（4–2–6）",
      step1: "1) 命名：我正在被什么拉扯？（驱动力/压力/身份/恐惧）",
      step2: "2) 降速：此刻不做不可逆承诺（至少 24h）",
      step3: "3) 脱轨窗口：写出 Plan B / 小试验 / 退出路径（任一即可）",
      step4: "4) 复位：把问题改写成“我还能保留哪些选择？”",
      ctaBack: "返回驾驶舱",
      ctaMirror: "返回 Mirror",
    };
  if (lang === "de")
    return {
      title: "Presence Mode",
      subtitle:
        "Ein ruhiger Runtime: Vor Irreversibilität Aufmerksamkeit zurück zu Bedingungen und Optionen.",
      breath: "30s Atmung (4–2–6)",
      step1: "1) Benennen: Was zieht gerade an mir? (Treiber/Druck/Identität/Angst)",
      step2: "2) Verlangsamen: Jetzt kein irreversibles Commitment (mind. 24h)",
      step3: "3) Ausstiegsfenster: Plan B / Mini-Test / Exit-Pfad (eins reicht)",
      step4: "4) Reset: Frage umformulieren: „Welche Optionen kann ich behalten?“",
      ctaBack: "Zurück ins Cockpit",
      ctaMirror: "Zurück zu Mirror",
    };
  return {
    title: "Presence Mode",
    subtitle:
      "A quiet runtime: before irreversibility, move attention from outcomes back to conditions and options.",
    breath: "30s breathing (4–2–6)",
    step1: "1) Name it: what is pulling me? (driver/pressure/identity/fear)",
    step2: "2) Slow down: no irreversible commitment now (at least 24h)",
    step3: "3) De-track window: Plan B / small trial / exit path (any one)",
    step4: "4) Reset: rewrite as “What options can I still keep?”",
    ctaBack: "Back to Cockpit",
    ctaMirror: "Back to Mirror",
  };
}

export default function PresenceClient({ lang }: { lang: Lang }) {
  const router = useRouter();
  const dict = useMemo(() => t(lang), [lang]);
  const [presenceSuggested, setPresenceSuggested] = useState(false);

  useEffect(() => {
    // 进入 Presence 时写入 context（让 cockpit 知道你在 presence）
    upsertContext({
      runtime: "presence",
      title: dict.title,
      subtitle: dict.subtitle,
      presenceWeight: 1,
      path: MIRROR_ROUTES.presence,
      moduleSlug: "irm04",
    });

    const s = readCockpit();
    setPresenceSuggested(!!s.cce?.presence);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-7">
        <div className="text-2xl font-semibold">{dict.title}</div>
        <div className="mt-2 text-sm opacity-80">{dict.subtitle}</div>

        {presenceSuggested ? (
          <div className="mt-4 text-xs opacity-70">
            ○⟳● Suggestion: Presence was triggered by cockpit conditions.
          </div>
        ) : null}
      </div>

      <div className="mt-8 space-y-4">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="text-sm font-semibold">{dict.breath}</div>
          <div className="mt-2 text-xs opacity-70">
            Inhale 4s → hold 2s → exhale 6s. Repeat.
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm opacity-90 space-y-2">
          <div>{dict.step1}</div>
          <div>{dict.step2}</div>
          <div>{dict.step3}</div>
          <div>{dict.step4}</div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => router.push(MIRROR_ROUTES.cockpit)}
          className="rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
        >
          {dict.ctaBack} →
        </button>

        <button
          type="button"
          onClick={() => router.push(MIRROR_ROUTES.mirrorHome)}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
        >
          {dict.ctaMirror}
        </button>
      </div>
    </main>
  );
}

