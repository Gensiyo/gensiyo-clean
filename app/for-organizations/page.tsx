// app/for-organizations/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

type Tile = { title: string; desc: string; href: string };

function TileCard({ title, desc, href }: Tile) {
  return (
    <Link
      href={href}
      className="block rounded-xl border p-5 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="text-sm opacity-80 leading-relaxed">{desc}</p>
        </div>
        <span className="text-sm opacity-60">→</span>
      </div>
    </Link>
  );
}

export default async function ForOrganizationsPage() {
  const lang = await getLangFromRequest();

  // ✅ 冻结主文案：src/content/for-organizations/index.{lang}.md
  const content = await getContent(["for-organizations"], lang);

  const tiles: Tile[] = [
    {
      title: "Institutional Landing",
      desc: "Public map: Protected Questioning → CSI/II/DFL → Governance → Survival probability.",
      href: "/for-organizations/institutional",
    },
    {
      title: "OCE™ Quick Scan",
      desc: "9-question structural health check (local-only).",
      href: "/for-organizations/quick-scan",
    },
    {
      title: "Why Consensus Fails",
      desc: "Consensus without protected questioning is delayed system failure.",
      href: "/for-organizations/why-consensus-fails",
    },
    {
      title: "Dashboard Framework",
      desc: "Track CSI/II/DFL with signals, thresholds, and triggers.",
      href: "/for-organizations/dashboard-framework",
    },
    {
      title: "Governance Safeguards",
      desc: "Minimum protection before irreversible decisions.",
      href: "/for-organizations/governance-safeguards",
    },
    {
      title: "Implementation Framework",
      desc: "How to institutionalize protected questioning (roles, de-penalization, traceability, anonymous phase).",
      href: "/for-organizations/implementation-framework",
    },
    {
      title: "Institutional Positioning",
      desc: "Public positioning statement for boards, founders, and decision-makers.",
      href: "/for-organizations/positioning",
    },
  ];

  return (
    <div>
      <MDXPage
        title="For Organizations"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={content.html}
      />

      <main className="mx-auto max-w-3xl px-6 pb-16 space-y-6">
        <section className="grid gap-3 sm:grid-cols-2">
          {tiles.map((t) => (
            <TileCard key={t.href} {...t} />
          ))}
        </section>
      </main>
    </div>
  );
}

