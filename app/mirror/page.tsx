// app/mirror/page.tsx
import Link from "next/link";
import OpenCognitiveMapButton from "@/components/mirror/OpenCognitiveMapButton";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";
import { getLangFromRequest, type Lang } from "@/lib/lang";
import { mirrorDict } from "@/lib/i18n/mirror"; // 你现有的 dict（如已用 Lang，可自己做映射）

function ModuleCard(props: {
  title: string;
  subtitle: string;
  description: string;
  href: string;
}) {
  const { title, subtitle, description, href } = props;

  return (
    <Link
      href={href}
      className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
    >
      <div className="flex items-baseline justify-between gap-3">
        <div className="text-lg font-semibold tracking-tight">{title}</div>
        <div className="text-xs opacity-60 group-hover:opacity-80">Open →</div>
      </div>

      <div className="mt-2 text-sm font-semibold opacity-90">{subtitle}</div>
      <div className="mt-3 text-sm opacity-70">{description}</div>
    </Link>
  );
}

export default async function MirrorPage() {
  const lang: Lang = await getLangFromRequest();
  const locale = lang; // 你现在 Lang = "en"|"de"|"zh"，正好当 Locale 用
  const dict = (mirrorDict as any)[locale] ?? (mirrorDict as any).en;

  const headerHint =
    (dict as any).hint ??
    (lang === "zh"
      ? "在不可逆之前：评估驱动力、环境与稳定性。"
      : lang === "de"
      ? "Vor irreversiblen Schritten: Treiber, Umfeld und Stabilität prüfen."
      : "Before irreversible steps: evaluate drivers, environment, and stability.");

  const footerNote =
    (dict as any).footer ??
    (lang === "zh"
      ? "不评分、不排名。最终判断权始终属于你。"
      : lang === "de"
      ? "Kein Scoring. Kein Ranking. Das letzte Urteil bleibt bei dir."
      : "No scoring. No ranking. Human judgment remains final.");

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      {/* Header */}
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8 md:p-10">
        <div className="text-3xl font-semibold tracking-tight">{dict.title}</div>
        <div className="mt-6 whitespace-pre-line text-xl opacity-90">{dict.line}</div>
        <div className="mt-4 text-sm opacity-70">{headerHint}</div>
      </div>

      {/* IRM Modules */}
      <div className="mt-10 grid gap-6 md:grid-cols-4">
        <ModuleCard
          title="IRM-01"
          subtitle={lang === "zh" ? "决策驱动力" : lang === "de" ? "Entscheidungs-Treiber" : "Decision Driver"}
          description={lang === "zh" ? "识别当前正在牵引你的内在吸引子。" : lang === "de" ? "Erkenne den inneren Attraktor." : "Identify what is steering your decision."}
          href={MIRROR_ROUTES.irm01Home}
        />
        <ModuleCard
          title="IRM-02"
          subtitle={lang === "zh" ? "决策环境" : lang === "de" ? "Entscheidungs-Umfeld" : "Decision Environment"}
          description={lang === "zh" ? "识别复杂性、压力与外部扭曲源。" : lang === "de" ? "Komplexität, Druck und Verzerrungen." : "Detect complexity, pressure, and distortions."}
          href={MIRROR_ROUTES.irm02Home}
        />
        <ModuleCard
          title="IRM-03"
          subtitle={lang === "zh" ? "认知稳定性" : lang === "de" ? "Kognitive Stabilität" : "Cognitive Stability"}
          description={lang === "zh" ? "检查当前状态是否支持不可逆行动。" : lang === "de" ? "Trägt dein Zustand irreversible Schritte?" : "Check if your state supports irreversible action."}
          href={MIRROR_ROUTES.irm03Home}
        />
        {/* ✅ IRM-04 */}
        <ModuleCard
          title="IRM-04"
          subtitle={lang === "zh" ? "不可逆雷达" : lang === "de" ? "Irreversibilitäts-Radar" : "Irreversibility Radar"}
          description={lang === "zh" ? "看见不可逆性、退出成本与备选空间。" : lang === "de" ? "Irreversibilität, Exit-Kosten, Backup-Raum." : "Make irreversibility & fallback space visible."}
          href={MIRROR_ROUTES.irm04Check}    
        />
      </div>

      {/* Doc modules (✅ 明确指向真实页面，不要再指到同一个 slug) */}
      <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="text-sm font-semibold opacity-90">
          {lang === "zh" ? "Mirror 文档模块" : lang === "de" ? "Mirror-Dokumente" : "Mirror Docs"}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Link href="/mirror/prelude" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm hover:bg-white/10">
            {lang === "zh" ? "Mirror 前置" : lang === "de" ? "Mirror Prelude" : "Mirror Prelude"} →{" "}
            <span className="opacity-70">{lang === "zh" ? "打开模块内容" : lang === "de" ? "Öffnen" : "Open"}</span>
          </Link>

          <Link href="/mirror/mvp" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm hover:bg-white/10">
            {lang === "zh" ? "打开 MVP" : lang === "de" ? "MVP öffnen" : "Open MVP"} →
            <span className="opacity-70">{lang === "zh" ? "打开模块内容" : lang === "de" ? "Öffnen" : "Open"}</span>
          </Link>
        </div>
      </div>

      {/* Secondary tools */}
      <div className="mt-10 flex flex-wrap gap-4">
        <OpenCognitiveMapButton locale={locale as any} />
      </div>

      <div className="mt-6 text-xs opacity-60">{footerNote}</div>
    </main>
  );
}

