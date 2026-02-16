// app/mirror/irm-01/result/page.tsx
import { getLangFromRequest } from "@/lib/lang";
import { getIRM01Dict } from "@/lib/i18n/mirror-irm01";
import OpenCognitiveMapButton from "@/components/mirror/OpenCognitiveMapButton";

function clamp0to10(x: number) {
  return Math.max(0, Math.min(10, x));
}

function parseAnswers(raw: string | null): Record<string, 0 | 1> {
  if (!raw) return {};
  try {
    const decoded = decodeURIComponent(raw);
    const obj = JSON.parse(decoded);
    return obj && typeof obj === "object" ? obj : {};
  } catch {
    return {};
  }
}

function sumYes(a: Record<string, 0 | 1>) {
  return Object.values(a).reduce((s, v) => s + (v === 1 ? 1 : 0), 0);
}

function deriveSignals(a: Record<string, 0 | 1>) {
  const yes = sumYes(a);
  const risk = yes >= 6 ? "RED" : yes >= 3 ? "AMBER" : "GREEN";

  const csiRisk = (a.q1 ?? 0) + (a.q4 ?? 0) + (a.q7 ?? 0) + (a.q9 ?? 0);
  const iiRisk = (a.q5 ?? 0) + (a.q2 ?? 0);
  const dflRisk = (a.q2 ?? 0) + (a.q3 ?? 0) + (a.q8 ?? 0);

  const csi = clamp0to10(10 - csiRisk * 2.2);
  const ii = clamp0to10(10 - iiRisk * 3.0);
  const dfl = clamp0to10(10 - dflRisk * 2.6);

  return { risk, csi, ii, dfl };
}

export default async function IRM01ResultPage({
  searchParams,
}: {
  searchParams: Promise<{ a?: string }>;
}) {
  const lang = await getLangFromRequest();
  const t = getIRM01Dict(lang);

  const sp = await searchParams;
  const answers = parseAnswers(sp.a ?? null);

  const { risk, csi, ii, dfl } = deriveSignals(answers);

  const badge =
    risk === "RED" ? t.riskFlagRed : risk === "AMBER" ? t.riskFlagAmber : t.riskFlagGreen;

  const next =
    risk === "RED" ? t.nextRed : risk === "AMBER" ? t.nextAmber : t.nextGreen;

  return (
    <main className="mx-auto max-w-2xl px-6 py-10 space-y-6">
      <section className="rounded-2xl border p-6 space-y-2">
        <h1 className="text-xl font-semibold">{t.resultTitle}</h1>
        <p className="text-sm opacity-80">{t.resultSubtitle}</p>
      </section>

      <section className="rounded-2xl border p-6 space-y-3">
        <h2 className="text-base font-semibold">{badge}</h2>
        <p className="text-sm opacity-80 leading-relaxed">{next}</p>
        <div className="text-xs opacity-60">{t.boundaryNote}</div>
      </section>

      <section className="rounded-2xl border p-6 space-y-3">
        <p className="text-sm opacity-80">{t.openMapHint}</p>
        <OpenCognitiveMapButton csi={csi} ii={ii} dfl={dfl} />
      </section>

      <div className="flex flex-wrap gap-3 text-sm opacity-70">
        <a className="underline underline-offset-4" href="/mirror">
          {t.backToMirror}
        </a>
        <a className="underline underline-offset-4" href="/learn/foundations/irreversible-harm">
          {t.irreversibleHarmLink}
        </a>
      </div>
    </main>
  );
}

