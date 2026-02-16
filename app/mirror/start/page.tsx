// app/mirror/start/page.tsx
import Link from "next/link";

export default function MirrorStartPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Mirror · Start</h1>
        <p className="opacity-80">
          V0 placeholder. Next: plug in your questionnaire + report generator.
        </p>
      </header>

      <section className="rounded-xl border p-5 space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide opacity-70">
          Coming next
        </h2>
        <ul className="list-disc pl-5 space-y-1 text-sm opacity-85">
          <li>5-option buttons survey</li>
          <li>Compute: impulsiveRisk / projectionRisk / clarity</li>
          <li>Show “cooling” suggestion if risk is high</li>
        </ul>
      </section>

      <div className="text-sm opacity-75">
        <Link className="underline underline-offset-4" href="/mirror">
          Back to Mirror
        </Link>
      </div>
    </div>
  );
}

