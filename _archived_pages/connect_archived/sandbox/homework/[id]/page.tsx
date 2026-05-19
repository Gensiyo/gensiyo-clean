import { Suspense } from "react";
import Link from "next/link";

type ReplayData = {
  id: string;
  title: string;
  decisionDate: string;

  weather: "clear" | "fog" | "storm" | "resistance";

  muBefore: number;
  muAfter: number;

  omegaBefore: number;
  omegaAfter: number;

  sentence: string;
  learning: string;
};

/**
 * mock fetch — later replace with DB
 */
async function fetchReplay(id: string): Promise<ReplayData> {
  return {
    id,
    title: "IRM-08 Strategic Optionality Decision",
    decisionDate: "2026-03-02",

    weather: "fog",

    muBefore: 0.72,
    muAfter: 0.58,

    omegaBefore: 0.41,
    omegaAfter: 0.57,

    sentence:
      "Delaying irreversible action reduced pressure but structural uncertainty remained.",

    learning:
      "Reality indicated that waiting preserved optionality. Emotional urgency was not aligned with external constraints.",
  };
}

function weatherIcon(w: ReplayData["weather"]) {
  switch (w) {
    case "clear":
      return "☀️";
    case "fog":
      return "🌫";
    case "storm":
      return "⛈";
    case "resistance":
      return "🧱";
  }
}

async function ReplayContent({
  params,
}: {
  params: { id: string };
}) {
  const data = await fetchReplay(params.id);

  const muDelta = data.muAfter - data.muBefore;
  const omegaDelta = data.omegaAfter - data.omegaBefore;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 space-y-10">

      {/* HEADER */}
      <div className="space-y-2">
        <Link
          href="/connect/sandbox/homework"
          className="text-sm opacity-70 hover:underline"
        >
          ← Back to Reality Log
        </Link>

        <h1 className="text-3xl font-light">{data.title}</h1>
        <p className="text-sm opacity-60">{data.decisionDate}</p>
      </div>

      {/* Reality Weather */}
      <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
        <div className="flex justify-between items-center">
          <span className="opacity-70">Reality Weather</span>
          <span className="text-3xl">
            {weatherIcon(data.weather)}
          </span>
        </div>
      </div>

      {/* Metrics Comparison */}
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-4">
        <h2 className="text-lg opacity-80">IRM Metrics Change</h2>

        <MetricRow
          label="μ (Pressure)"
          before={data.muBefore}
          after={data.muAfter}
          delta={muDelta}
          positiveIsGood={false}
        />

        <MetricRow
          label="Ω (Future Freedom)"
          before={data.omegaBefore}
          after={data.omegaAfter}
          delta={omegaDelta}
          positiveIsGood={true}
        />
      </div>

      {/* Reality Sentence */}
      <div className="rounded-3xl border border-cyan-400/20 bg-black/30 p-6">
        <p className="italic text-lg opacity-90">
          {data.sentence}
        </p>
      </div>

      {/* Learning */}
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-lg mb-3 opacity-80">
          Learning Extraction
        </h2>
        <p className="opacity-85 leading-relaxed">
          {data.learning}
        </p>
      </div>
    </div>
  );
}

function MetricRow({
  label,
  before,
  after,
  delta,
  positiveIsGood,
}: {
  label: string;
  before: number;
  after: number;
  delta: number;
  positiveIsGood: boolean;
}) {
  const good =
    positiveIsGood ? delta > 0 : delta < 0;

  return (
    <div className="flex justify-between text-sm">
      <span>{label}</span>

      <span className="opacity-70">
        {before.toFixed(2)} → {after.toFixed(2)}
      </span>

      <span
        className={`font-semibold ${
          good ? "text-green-400" : "text-red-400"
        }`}
      >
        {delta > 0 ? "+" : ""}
        {delta.toFixed(2)}
      </span>
    </div>
  );
}

function Loading() {
  return (
    <div className="min-h-[40vh] flex items-center justify-center">
      <div className="animate-spin text-4xl">⟳</div>
    </div>
  );
}

export default function Page(props: any) {
  return (
    <Suspense fallback={<Loading />}>
      <ReplayContent {...props} />
    </Suspense>
  );
}

