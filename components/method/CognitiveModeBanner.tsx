import Link from "next/link";
import { getCognitiveMode, modeCopy } from "@/lib/method/cognitive-mode";

type SP = Record<string, string | string[] | undefined>;

function pick(sp: SP, k: string) {
  const v = sp[k];
  return Array.isArray(v) ? v[0] : v;
}

function keepStringParams(sp: SP): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(sp)) {
    if (typeof v === "string" && v.trim() !== "") out[k] = v;
  }
  return out;
}

export default function CognitiveModeBanner({ sp }: { sp: SP }) {
  const from = pick(sp, "from");
  const cooled = pick(sp, "cooled") === "1";
  const boundary = pick(sp, "boundary") === "1";
  const guard = pick(sp, "guard");
  const lock = pick(sp, "lock");

  const mode = getCognitiveMode({ from, cooled, boundary, guard, lock });
  const copy = modeCopy(mode, lock);

  const kept = keepStringParams(sp);
  const query = new URLSearchParams(kept).toString();
  const ctaHref = query ? `${copy.ctaHref}?${query}` : copy.ctaHref;

  const frame =
    mode === "stop"
      ? "border opacity-100"
      : mode === "slow"
      ? "border opacity-90"
      : "border opacity-85";

  return (
    <section className={`rounded-2xl ${frame} p-5 mt-6 space-y-2`}>
      <div className="flex items-center justify-between gap-4">
        <div className="text-xs font-semibold tracking-wide opacity-70">
          MODE · {copy.title}
        </div>
        <Link className="text-sm underline underline-offset-4" href="/mirror">
          Back to Mirror
        </Link>
      </div>

      <div className="text-sm opacity-80">{copy.subtitle}</div>

      <div className="flex flex-wrap gap-2 pt-1">
        <Link
          href={ctaHref}
          className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          {copy.ctaLabel}
        </Link>

        <Link
          href={query ? `/method?${query}` : "/method"}
          className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          Method home →
        </Link>
      </div>
    </section>
  );
}

