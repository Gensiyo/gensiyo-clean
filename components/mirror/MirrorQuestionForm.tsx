"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitMirrorAction } from "@/server/actions/submitMirrorAction";

type MirrorQuestion = {
  id: string;
  prompt: string;
  hint?: string;
  min: number;
  max: number;
};

export function MirrorQuestionForm({
  questions,
  labels,
}: {
  questions: MirrorQuestion[];
  labels: {
    submit: string;
    reset: string;
  };
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const initialAnswers = Object.fromEntries(
    questions.map((q) => [q.id, 4]),
  ) as Record<string, number>;

  const [answers, setAnswers] = useState<Record<string, number>>(initialAnswers);
  const [error, setError] = useState<string | null>(null);

  function onReset() {
    setAnswers(initialAnswers);
    setError(null);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    startTransition(async () => {
      setError(null);

      const result = await submitMirrorAction({ answers });

      if (result.ok && result.redirectTo) {
        router.push(result.redirectTo);
      } else {
        setError(result.error ?? "Failed to submit Mirror assessment.");
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="space-y-4">
        {questions.map((question) => (
          <label
            key={question.id}
            className="block rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="text-sm font-medium text-white">{question.prompt}</div>
            {question.hint ? (
              <div className="mt-1 text-xs leading-5 text-white/45">
                {question.hint}
              </div>
            ) : null}

            <div className="mt-4 flex items-center gap-4">
              <input
                type="range"
                min={question.min}
                max={question.max}
                step={1}
                value={answers[question.id] ?? 4}
                onChange={(e) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [question.id]: Number(e.target.value),
                  }))
                }
                className="w-full"
              />
              <div className="min-w-8 text-right text-sm text-white/75">
                {answers[question.id] ?? 4}
              </div>
            </div>
          </label>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 hover:bg-cyan-400/15 disabled:opacity-50"
        >
          {isPending ? "…" : labels.submit}
        </button>

        <button
          type="button"
          onClick={onReset}
          disabled={isPending}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 hover:bg-white/10 disabled:opacity-50"
        >
          {labels.reset}
        </button>

        {error ? <div className="text-sm text-rose-300">{error}</div> : null}
      </div>
    </form>
  );
}

