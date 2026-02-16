import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import MDXPage from "@/components/MDXPage";

export default async function BecomeYoursIndexPage() {
  const lang = await getLangFromRequest();

  const title = lang === "zh" ? "成为自己" : lang === "de" ? "Werde du selbst" : "Becoming Yourself";
  const subtitle =
    lang === "zh"
      ? "稳定、边界与能力：自治之前的前提。"
      : lang === "de"
      ? "Stabilität, Grenzen, Fähigkeit – Voraussetzungen für Autonomie."
      : "Stability, boundary, and capability as preconditions of autonomy.";

  const html =
    lang === "zh"
      ? `<p>不是先“定义身份”，而是先获得稳定与退出能力。</p>`
      : lang === "de"
      ? `<p>Nicht zuerst Identität definieren – zuerst Stabilität und Exit-Fähigkeit.</p>`
      : `<p>Not identity first—stability and exit capacity first.</p>`;

  const Card = ({ href, title, desc }: { href: string; title: string; desc: string }) => (
    <Link
      href={href}
      className="block rounded-xl border p-5 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="text-base font-semibold">{title}</div>
          <div className="text-sm opacity-80">{desc}</div>
        </div>
        <span className="text-sm opacity-60">→</span>
      </div>
    </Link>
  );

  return (
    <div>
      <MDXPage title={title} subtitle={subtitle} html={html} />
     import Link from "next/link";

{/* 在 return 中合适的位置加入 */}
<div className="mt-8 rounded-xl border p-5 space-y-3">
  <h3 className="font-semibold">
    Measuring Stability & Insight
  </h3>

  <p className="text-sm opacity-80">
    When autonomy is real, it should be measurable.
    Cognitive economy introduces three capability indices:
    Core Stability, Insight, and Decision Freedom.
  </p>

  <Link
    href="/learn/become-yours/metrics"
    className="inline-block text-sm underline underline-offset-4"
  >
    Read: CSI · II · DFL →
  </Link>
</div>

      <div className="mx-auto max-w-3xl px-6 pb-12 space-y-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card
            href="/learn/become-yours/identity"
            title={lang === "zh" ? "身份" : lang === "de" ? "Identität" : "Identity"}
            desc={lang === "zh" ? "不让叙事替代现实。" : lang === "de" ? "Narrativ ≠ Realität." : "Narratives are not reality."}
          />
          <Card
            href="/learn/become-yours/boundary"
            title={lang === "zh" ? "边界" : lang === "de" ? "Grenzen" : "Boundary"}
            desc={lang === "zh" ? "保留退出与拒绝的能力。" : lang === "de" ? "Exit & Nein-Fähigkeit." : "Preserve exit and refusal capacity."}
          />
          <Card
            href="/learn/become-yours/capability"
            title={lang === "zh" ? "能力" : lang === "de" ? "Fähigkeit" : "Capability"}
            desc={lang === "zh" ? "把能量投向必要领域。" : lang === "de" ? "Energie auf das Notwendige." : "Invest energy where it matters."}
          />
        </div>
      </div>
    </div>
  );
}

