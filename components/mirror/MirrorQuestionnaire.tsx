"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MIRROR_QUESTIONS } from "@/lib/mirror";
import { submitMirrorAction } from "@/server/actions/submitMirrorAction";

const OPTIONS = [
  { value: 1, label: "Strongly disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly agree" },
];

export function MirrorQuestionnaire() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const questions = useMemo(() => MIRROR_QUESTIONS, []);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  async function handleSubmit() {
    startTransition(async () => {
      const result = await submitMirrorAction({ answers });
      if (result.ok && result.redirectTo) {
        router.push(result.redirectTo);
      } else {
        console.error(result.error);
      }
    });
  }

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        void handleSubmit();
      }}
    >
      <div className="space-y-4">
        {questions.map((question, index) => (
          <div
            key={question.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="text-xs text-white/35">Q{index + 1}</div>
            <div className="mt-2 text-sm font-medium text-white">
              {question.prompt}
            </div>
            <div className="mt-4 grid gap-2 md:grid-cols-5">
              {OPTIONS.map((option) => {
                const active = answers[question.id] === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [question.id]: option.value,
                      }))
                    }
                    className={`rounded-xl border px-3 py-2 text-sm transition ${
                      active
                        ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-100"
                        : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 hover:bg-cyan-400/15 disabled:opacity-50"
      >
        {isPending ? "Generating..." : "Generate Driver Profile"}
      </button>
    </form>
  );
}

