// app/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getHomeContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";
import FlowMap from "@/components/FlowMap";

type Entry = {
  title: string;
  desc: string;
  href: string;
  badge?: string;
};

function EntryCard({ title, desc, href, badge }: Entry) {
  return (
    <Link
      href={href}
      className="block rounded-xl border p-5 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold">{title}</h3>
            {badge ? (
              <span className="text-[11px] rounded-full border px-2 py-0.5 opacity-80">
                {badge}
              </span>
            ) : null}
          </div>
          <p className="text-sm opacity-80 leading-relaxed">{desc}</p>
        </div>
        <span className="text-sm opacity-60">→</span>
      </div>
    </Link>
  );
}

export default async function HomePage() {
  const lang = await getLangFromRequest();
  const content = await getHomeContent(lang);

  const entries: Entry[] = [
    {
      title: "Learn",
      desc: "Build the cognitive foundations before irreversible choices.",
      href: "/learn",
    },
    {
      title: "Mirror",
      desc: "Reflect decision conditions (state) before Method is applied.",
      href: "/mirror",
    },
    {
      title: "Method",
      desc: "C3R decision governance for irreversible consequences.",
      href: "/method",
    },
    {
      title: "About",
      desc: "GENSIYO 1.0 architecture and how the system fits together.",
      href: "/about/architecture",
    },
    {
      title: "OCE™ Quick Scan",
      desc: "9 questions to scan organizational cognitive health (CSI / II / DFL).",
      href: "/for-organizations/quick-scan",
      badge: "Start here",
    },
  ];

  return (
    <div>
      {/* 主文案（来自 MD） */}
      <MDXPage
        title="GENSIYO"
        subtitle="Decision governance for irreversible consequences."
        html={content.html}
      />

      {/* ✅ Home 入口：让用户一进来就知道从哪里开始 */}
      <section className="mx-auto max-w-3xl px-6 pb-10 space-y-4">
        <header className="space-y-1">
          <h2 className="text-base font-semibold">Start</h2>
          <p className="text-sm opacity-75">
            Choose an entry. Learn builds foundations, Mirror reflects state, Method governs action.
          </p>
        </header>

        <div className="grid gap-3 sm:grid-cols-2">
          {entries.map((e) => (
            <EntryCard key={e.href} {...e} />
          ))}
        </div>
      </section>

      {/* Flow Map（结构总览） */}
      <div className="mx-auto max-w-3xl px-6 pb-16">
        <FlowMap lang={lang} />
      </div>
    </div>
  );
}

// app/page.tsx 的 FlowMap 区块内（你现在的 FlowMap 也可以保留）
      {/* ✅ Cognitive Dynamics (θ-space) */}
      <section className="mx-auto max-w-3xl px-6 pb-16 space-y-4">
        <header className="space-y-1">
          <h2 className="text-base font-semibold">Cognitive Dynamics</h2>
          <p className="text-sm opacity-75">
            Two attractor trajectories in θ-space (defensive vs generative) and the phase-transition threshold θc.
          </p>
        </header>

        <div className="rounded-2xl border overflow-hidden">
          <div className="relative w-full" style={{ aspectRatio: "900 / 420" }}>
            {/* 用 next/image 也行，但这里用原生 img 更“零依赖、零坑” */}
            <img
              src="/theta-space.v1.svg"
              alt="θ-space attractor map"
              className="w-full h-auto block"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            href="/learn/cognitive-economy/non-zero-dynamics"
          >
            Open module →
          </a>

          <a
            className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
            href="/learn/cognitive-economy"
          >
            Open Cognitive Economy Map →
          </a>
        </div>
      </section>
<div className="mx-auto max-w-5xl px-6 pb-16">
  <div className="rounded-2xl border overflow-hidden">
    <img
      src="/gensiyo-visual-map.v1.svg"
      alt="GENSIYO Visual Map v1.1"
      className="w-full h-auto"
    />
  </div>
</div>
