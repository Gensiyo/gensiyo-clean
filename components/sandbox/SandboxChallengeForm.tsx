"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitSandboxAction } from "@/server/actions/submitSandboxAction";

type SandboxChallengeFormProps = {
  challenge: {
    id?: string;
    slug: string;
    title?: string;
    prompts?: {
      context: string;
      problemFraming: string;
      systemAnalysis: string;
      conceptDesign: string;
      reflection: string;
    };
  };
  labels: {
    context: string;
    problemFraming: string;
    systemAnalysis: string;
    conceptDesign: string;
    reflection: string;
    submit: string;
    reset: string;
    saving: string;
    failed: string;
 };
};

export function SandboxChallengeForm({
  challenge,
  labels,
}: SandboxChallengeFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [answers, setAnswers] = useState({
    context: "",
    problemFraming: "",
    systemAnalysis: "",
    conceptDesign: "",
    reflection: "",
  });

  const [error, setError] = useState<string | null>(null);

  function setField(
    key: keyof typeof answers,
    value: string,
  ) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  function onReset() {
    setAnswers({
      context: "",
      problemFraming: "",
      systemAnalysis: "",
      conceptDesign: "",
      reflection: "",
    });
    setError(null);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    startTransition(async () => {
      setError(null);

      const result = await submitSandboxAction({
        challengeId: challenge.id ?? challenge.slug,
        challengeSlug: challenge.slug,
        difficulty: "explorer",
        answers,
      });

      if (result.ok && result.redirectTo) {
        router.push(result.redirectTo);
      } else {
        setError(result.error ?? "Failed to submit challenge.");
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <PromptField
        label={labels.context}
        prompt={challenge.prompts?.context}
        value={answers.context}
        onChange={(value) => setField("context", value)}
      />
      <PromptField
        label={labels.problemFraming}
        prompt={challenge.prompts?.problemFraming}
        value={answers.problemFraming}
        onChange={(value) => setField("problemFraming", value)}
      />
      <PromptField
        label={labels.systemAnalysis}
        prompt={challenge.prompts?.systemAnalysis}
        value={answers.systemAnalysis}
        onChange={(value) => setField("systemAnalysis", value)}
      />
      <PromptField
        label={labels.conceptDesign}
        prompt={challenge.prompts?.conceptDesign}
        value={answers.conceptDesign}
        onChange={(value) => setField("conceptDesign", value)}
      />
      <PromptField
        label={labels.reflection}
        prompt={challenge.prompts?.reflection}
        value={answers.reflection}
        onChange={(value) => setField("reflection", value)}
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 hover:bg-cyan-400/15 disabled:opacity-50"
        >
          setError(result.error ?? labels.failed)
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

function PromptField({
  label,
  prompt,
  value,
  onChange,
}: {
  label: string;
  prompt?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-sm font-medium text-white">{label}</div>
      {prompt ? (
        <div className="mt-1 text-xs leading-5 text-white/45">{prompt}</div>
      ) : null}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={5}
        className="mt-4 w-full rounded-xl border border-white/10 bg-[#0F1522] px-4 py-3 text-sm text-white outline-none placeholder:text-white/25"
      />
    </label>
  );
}

