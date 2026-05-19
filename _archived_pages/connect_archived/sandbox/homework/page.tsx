"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";

type HomeworkItem = {
  id: string;
  title: string;
  date: string;
  realityWeather: "clear" | "fog" | "storm" | "resistance";
  muDelta: number;
  omegaDelta: number;
  sentence: string;
};

/**
 * ✅ Server Component data fetch
 * later replace with DB / Supabase
 */
async function fetchHomework(): Promise<HomeworkItem[]> {
  // mock — replace with DB query
  return [
    {
      id: "1",
      title: "IRM-04 Decision Review",
      date: "2026-03-02",
      realityWeather: "fog",
      muDelta: -0.12,
      omegaDelta: 0.08,
      sentence:
        "Your decision reduced emotional pressure, but structural resistance remained.",
    },
    {
      id: "2",
      title: "IRM-08 Optionality Check",
      date: "2026-02-24",
      realityWeather: "clear",
      muDelta: -0.25,
      omegaDelta: 0.22,
      sentence:
        "Freedom expanded after delaying irreversible commitment.",
    },
  ];
}

function weatherIcon(w: HomeworkItem["realityWeather"]) {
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

async function HomeworkContent() {
  const lang = await useLang();
  const items = await fetchHomework();

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 space-y-10">

      {/* HERO */}
      <div className="text-center space-y-4">
        <div className="text-5xl">🧭</div>
        <h1 className="text-4xl font-light">
          Decision Reality Log
        </h1>
        <p className="opacity-70 text-lg">
          When decisions meet reality, learning begins.
        </p>
      </div>

      {/* Reality Weather Summary */}
      <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
        <h2 className="text-lg opacity-80 mb-3">
          Reality Weather
        </h2>
        <p className="text-sm opacity-70">
          Reality does not judge correctness.  
          It reveals consequences.
        </p>
      </div>

      {/* Homework Timeline */}
      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <div className="text-lg font-semibold">
                  {item.title}
                </div>
                <div className="text-xs opacity-60">
                  {item.date}
                </div>
              </div>

              <div className="text-2xl">
                {weatherIcon(item.realityWeather)}
              </div>
            </div>

            {/* Reality Sentence */}
            <p className="mt-4 text-sm opacity-80 italic">
              {item.sentence}
            </p>

            {/* Metrics */}
            <div className="mt-4 flex gap-6 text-sm">
              <div>
                μ Δ:
                <span
                  className={`ml-2 font-semibold ${
                    item.muDelta < 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {item.muDelta.toFixed(2)}
                </span>
              </div>

              <div>
                Ω Δ:
                <span
                  className={`ml-2 font-semibold ${
                    item.omegaDelta > 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {item.omegaDelta.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Detail link */}
            <div className="mt-5">
              <Link
                href={`/connect/sandbox/homework/${item.id}`}
                className="text-sm text-cyan-400 hover:underline"
              >
                Review decision →
              </Link>
            </div>
          </div>
        ))}
      </div>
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

export default async function Page() {
  return (
    <Suspense fallback={<Loading />}>
      <HomeworkContent />
    </Suspense>
  );
}

