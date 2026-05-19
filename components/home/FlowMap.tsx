// src/components/home/FlowMap.tsx
import Link from "next/link";

type Node = {
  title: string;
  desc: string;
  href: string;
  badge?: string;
};

const Box = ({ title, desc, href, badge }: Node) => (
  <Link
    href={href}
    className="block rounded-xl border p-5 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
  >
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold">{title}</h3>
          {badge ? (
            <span className="text-[11px] px-2 py-0.5 rounded-full border opacity-80">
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

const Arrow = () => (
  <div className="hidden sm:flex items-center justify-center opacity-50 select-none">
    <span className="text-xl">→</span>
  </div>
);

export default function FlowMap() {
  const nodes: Node[] = [
    {
      title: "Learn",
      desc: "A long-term rational education system. Builds the interpretive base for Mirror results.",
      href: "/learn",
    },
    {
      title: "Mirror",
      desc: "Reflects decision conditions (state), so Method is not applied on unstable ground.",
      href: "/mirror",
    },
    {
      title: "Method",
      desc: "C³R framework for irreversible decisions: Calm · Clarity · Cost · Repairability.",
      href: "/method",
    },
    {
      title: "Governance",
      desc: "Structural safeguards that make irreversible harm harder to produce over time.",
      href: "/about/governance",
      badge: "Core",
    },
  ];

  return (
    <section className="rounded-2xl border p-5 sm:p-6 space-y-4">
      <div className="space-y-1">
        <h2 className="text-sm font-semibold uppercase tracking-wide opacity-70">
          Flow Map
        </h2>
        <p className="text-sm opacity-80">
          Mirror protects the state. Method governs the decision moment. Governance protects the system over time.
        </p>
      </div>

      {/* Desktop: one row with arrows */}
      <div className="hidden sm:grid grid-cols-[1fr,auto,1fr,auto,1fr,auto,1fr] gap-3 items-stretch">
        <Box {...nodes[0]} />
        <Arrow />
        <Box {...nodes[1]} />
        <Arrow />
        <Box {...nodes[2]} />
        <Arrow />
        <Box {...nodes[3]} />
      </div>

      {/* Mobile: stacked */}
      <div className="sm:hidden grid gap-3">
        {nodes.map((n) => (
          <Box key={n.href} {...n} />
        ))}
      </div>

      <div className="pt-2 border-t text-sm opacity-75">
        <span className="opacity-80">Members:</span>{" "}
        <Link className="underline underline-offset-4" href="/connect">
          Connect
        </Link>{" "}
        (responsibility-gated)
      </div>
    </section>
  );
}

