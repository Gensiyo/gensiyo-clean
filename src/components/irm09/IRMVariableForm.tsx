"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { getIRM09TemplateBySlug } from "@/lib/gen-invest/irm09Index";
import { submitIRM09Action } from "@/server/actions/submitIRM09Action";

type TemplateRef = {
  id: string;
  slug: string;
  title: string;
  titleZh: string;
};

export function IRMVariableForm({ template }: { template: TemplateRef }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const meta = useMemo(
    () => getIRM09TemplateBySlug(template.slug),
    [template.slug],
  );

  const allVariables = useMemo(() => {
    if (!meta) return [];
    return [...meta.primaryVariables, ...(meta.secondaryVariables ?? [])];
  }, [meta]);

  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(allVariables.map((item) => [item.key, item.defaultValue])),
  );

  if (!meta) {
    return <div className="text-sm text-white/60">Template not found.</div>;
  }

  async function handleSubmit() {
    startTransition(async () => {
      const result = await submitIRM09Action({
        templateSlug: template.slug,
        values,
      });

      if (result.ok && result.redirectTo) {
        router.push(result.redirectTo);
      } else {
        console.error(result.error);
      }
    });
  }

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        void handleSubmit();
      }}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {allVariables.map((item) => {
          const currentValue = values[item.key] ?? item.defaultValue;

          return (
            <div
              key={item.key}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-medium text-white">{item.label}</div>
                  <div className="mt-1 text-xs text-white/45">{item.labelZh}</div>
                </div>
                <div className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-2 py-1 text-sm text-cyan-200">
                  {currentValue}
                </div>
              </div>

              <p className="mt-3 text-sm text-white/60">{item.description}</p>

              <div className="mt-4">
                <input
                  type="range"
                  min={item.min}
                  max={item.max}
                  step={1}
                  value={currentValue}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      [item.key]: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-cyan-400"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 hover:bg-cyan-400/15 disabled:opacity-50"
        >
          {isPending ? "Analyzing..." : "Analyze Decision"}
        </button>
      </div>
    </form>
  );
}

