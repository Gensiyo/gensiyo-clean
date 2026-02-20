import Link from "next/link";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";
import { mirrorIRM02 } from "@/lib/i18n/mirror-irm02";

export default function IRM02HomePage() {
  const dict = mirrorIRM02.en;

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-2xl font-semibold">{dict.title}</div>
        <div className="mt-3 text-sm opacity-85">{dict.subtitle}</div>

        <div className="mt-8">
          <Link
            href={MIRROR_ROUTES.irm02Check}
            className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
          >
            {dict.start}
          </Link>
        </div>
      </div>
    </main>
  );
}

