// app/mirror/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getMirrorContent } from "@/lib/mdx";
import ContentLayout from "@/components/ContentLayout";
import ThetaSpace from "@/components/theta/ThetaSpace";

type Tile = {
  title: string;
  desc: string;
  href: string;
  badge?: string;
};

function TileCard({ title, desc, href, badge }: Tile) {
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

export default async function MirrorPage() {
  const lang = await getLangFromRequest();
  const content = await getMirrorContent(lang);

  const tiles: Tile[] = [
    {
      title: "IRM-01",
      desc: "Decision condition check (9 questions, 2–3 minutes).",
      href: "/mirror/irm-01",
      badge: "Start",
    },
    {
      title: "IRM-02",
      desc: "Cooling layer: restore psychological distance before commitment.",
      href: "/mirror/irm-02",
    },
    {
      title: "IRM-03",
      desc: "Boundary check: verify exit permission before irreversible steps.",
      href: "/mirror/irm-03",
    },
  ];

  return (
    <ContentLayout
      title="Mirror"
      subtitle="Before irreversible steps: check conditions, not people."
      lang={lang}
      html={content.html}
      backHref="/"
      backLabel="Home"
    >
     <section className="mt-6 space-y-3">
  <ThetaSpace />
</section>
      <section className="mt-6 grid gap-3 sm:grid-cols-2">
        {tiles.map((t) => (
          <TileCard key={t.href} {...t} />
        ))}
      </section>
    </ContentLayout>
  );
}

