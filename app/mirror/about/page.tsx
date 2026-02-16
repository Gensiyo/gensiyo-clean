// app/mirror/about/page.tsx
import Link from "next/link";

export default function MirrorAboutPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Mirror · About</h1>
        <p className="opacity-80">
          Mirror is a cognitive risk mirror — not a judge, not a diagnosis.
        </p>
      </header>

      <section className="rounded-xl border p-5 space-y-3 text-sm leading-relaxed">
        <p>
          Mirror helps you detect decision-danger states: urgency, stress,
          narrative capture, and low meta-awareness.
        </p>
        <p>
          It does not tell you what to choose. It tells you whether your current
          state is likely to produce avoidable irreversible mistakes.
        </p>
      </section>

      <div className="text-sm opacity-75">
        <Link className="underline underline-offset-4" href="/mirror">
          Back to Mirror
        </Link>
      </div>
    </div>
  );
}

