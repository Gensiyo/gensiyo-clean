"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitSandboxAction } from "@/server/actions/submitSandboxAction";

type SandboxPromptStepsProps = {
  challengeId: string;
  challengeSlug: string;
  difficulty: "explorer" | "analyst" | "strategist" | "systemArchitect";
};

export function SandboxPromptSteps({
  challengeId,
  challengeSlug,
  difficulty,
}: SandboxPromptStepsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [answers, setAnswers] = useState({
    context: "",
    problemFraming: "",
    systemAnalysis: "",
    conceptDesign: "",
    reflection: "",
  });

  async function handleSubmit() {
    startTransition(async () => {
      const result = await submitSandboxAction({
        challengeId,
        challengeSlug,
        difficulty,
        answers,
      });

      if (result.ok && result.redirectTo) {
        router.push(result.redirectTo);
      } else {
        console.error(result.error);
      }
    });
  }

  const fields: Array<{
    key: keyof typeof answers;
    title: string;
    placeholder: string;
  }> = [
    {
      key: "context",
      title: "1. Context",
      placeholder: "Describe the broader context and why this challenge matters.",
    },
    {
      key: "problemFraming",
      title: "2. Problem Framing",
      placeholder: "Define the problem clearly. What is the real question here?",
    },
    {
      key: "systemAnalysis",
      title: "3. System Analysis",
      placeholder: "Map variables, dependencies, constraints, and trade-offs.",
    },
    {
      key: "conceptDesign",
      title: "4. Concept Design",
      placeholder: "Propose a concept, structure, or strategy.",
    },
    {
      key: "reflection",
      title: "5. Reflection",
      placeholder: "What did you learn? What assumptions changed?",
    },
  ];

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        void handleSubmit();
      }}
    >
      {fields.map((field) => (
        <div
          key={field.key}
          className="rounded-2xl border border-white/10 bg-white/5 p-4"
        >
          <div className="mb-3 font-medium text-white">{field.title}</div>
          <textarea
            value={answers[field.key]}
            onChange={(e) =>
              setAnswers((prev) => ({
                ...prev,
                [field.key]: e.target.value,
              }))
            }
            rows={6}
            placeholder={field.placeholder}
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-cyan-400/40"
          />
        </div>
      ))}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 hover:bg-cyan-400/15 disabled:opacity-50"
      >
        {isPending ? "Scoring..." : "Submit Challenge"}
      </button>
    </form>
  );
}

