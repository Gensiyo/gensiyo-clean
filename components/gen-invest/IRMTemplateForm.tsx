"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitIRM09Action } from "@/server/actions/submitIRM09Action";

type IRMVariable = {
  key: string;
  label: string;
  hint?: string;
  defaultValue: number;
};

type IRMTemplateFormProps = {
  template: {
    slug: string;
    title: string;
    summary?: string;
    primaryVariables: IRMVariable[];
  };
  labels: {
    submit: string;
    reset: string;
   saving: string;
  failed: string;
  };
};

export function IRMTemplateForm({
  template,
  labels,
}: IRMTemplateFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const initialValues = Object.fromEntries(
    template.primaryVariables.map((variable) => [variable.key, variable.defaultValue]),
  ) as Record<string, number>;

  const [values, setValues] = useState<Record<string, number>>(initialValues);
  const [status, setStatus] = useState<{
    kind: "idle" | "error";
    message?: string;
  }>({ kind: "idle" });

  function setValue(key: string, next: number) {
    setValues((prev) => ({
      ...prev,
      [key]: next,
    }));
  }

  function onReset() {
    setValues(initialValues);
    setStatus({ kind: "idle" });
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    startTransition(async () => {
      setStatus({ kind: "idle" });

      const result = await submitIRM09Action({
        templateSlug: template.slug,
        values,
        title: template.title,
      });

      if (result.ok && result.redirectTo) {
        router.push(result.redirectTo);
      } else {
        setStatus({
          kind: "error",
          message: result.error ?? "Failed to submit IRM-09.",
        });
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {template.summary ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-white/65">
          {template.summary}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {template.primaryVariables.map((variable) => (
          <label
            key={variable.key}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="text-sm font-medium text-white">{variable.label}</div>
            {variable.hint ? (
              <div className="mt-1 text-xs leading-5 text-white/45">
                {variable.hint}
              </div>
            ) : null}

            <div className="mt-4 flex items-center gap-4">
              <input
                type="range"
                min={1}
                max={7}
                step={1}
                value={values[variable.key] ?? variable.defaultValue}
                onChange={(e) => setValue(variable.key, Number(e.target.value))}
                className="w-full"
              />
              <div className="min-w-8 text-right text-sm text-white/75">
                {values[variable.key] ?? variable.defaultValue}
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
          essage: result.error ?? labels.failed
         </button>

        <button
          type="button"
          onClick={onReset}
          disabled={isPending}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 hover:bg-white/10 disabled:opacity-50"
        >
          {labels.reset}
        </button>

        {status.kind === "error" ? (
          <div className="text-sm text-rose-300">{status.message}</div>
        ) : null}
      </div>
    </form>
  );
}

