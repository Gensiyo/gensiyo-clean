import Link from "next/link";

export default function ResultNextSteps({
  gate,
}: {
  gate: "proceedable" | "cooling_recommended" | "safeguards_required";
}) {
  const title =
    gate === "proceedable"
      ? "Read this calmly"
      : gate === "cooling_recommended"
      ? "A calm next step"
      : "A safe next step";

  const note =
    gate === "proceedable"
      ? "This result reflects conditions, not correctness. Use it to stay honest, not to accelerate."
      : gate === "cooling_recommended"
      ? "This is not a stop sign. It is a signal that conditions may benefit from slowing down."
      : "This is not a judgment. It indicates conditions are not suitable for irreversible commitment without safeguards.";

  return (
    <section className="rounded-xl border p-5 space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wide opacity-70">
        {title}
      </h2>
      <p className="text-sm opacity-80 leading-relaxed">{note}</p>

      <div className="grid gap-2 sm:grid-cols-2">
        <Link className="rounded-lg border p-3 text-sm hover:bg-black/5 dark:hover:bg-white/10" href="/mirror/irm01/interpretation/gate">
          Interpretation of this result →
        </Link>

        <Link className="rounded-lg border p-3 text-sm hover:bg-black/5 dark:hover:bg-white/10" href="/learn/cognitive-hygiene/meta">
          Learn · Meta →
        </Link>

        <Link className="rounded-lg border p-3 text-sm hover:bg-black/5 dark:hover:bg-white/10" href="/learn/cognitive-hygiene/attention">
          Learn · Attention →
        </Link>

        <Link className="rounded-lg border p-3 text-sm hover:bg-black/5 dark:hover:bg-white/10" href="/method">
          Method · C3R →
        </Link>
      </div>

      <div className="pt-3 border-t text-xs opacity-70 leading-relaxed">
        This section is designed to support legitimate pause and clarity.
        It must not be used for coercion or blame.
      </div>
    </section>
  );
}

