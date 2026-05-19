"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updatePreferencesAction } from "@/server/actions/updatePreferencesAction";
import type { ThemeValue } from "@/lib/settings/theme";

type MobileThemeSwitcherProps = {
  currentTheme: ThemeValue;
  currentLabel: string;
  onDone?: () => void;
};

const OPTIONS: Array<{
  value: ThemeValue;
  label: string;
  short: string;
}> = [
  { value: "Dark", label: "Dark", short: "DK" },
  { value: "Light", label: "Light", short: "LT" },
  { value: "System", label: "System", short: "SYS" },
];

export function MobileThemeSwitcher({
  currentTheme,
  currentLabel,
  onDone,
}: MobileThemeSwitcherProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleSelect(theme: ThemeValue) {
    if (theme === currentTheme) {
      setOpen(false);
      onDone?.();
      return;
    }

    startTransition(async () => {
      setError(null);

      const result = await updatePreferencesAction({ theme });

      if (result.ok) {
        setOpen(false);
        onDone?.();
        router.refresh();
      } else {
        setError(result.error ?? "Failed to update theme.");
      }
    });
  }

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        disabled={isPending}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-white/75 disabled:opacity-50"
      >
        {isPending ? "Updating..." : `Theme: ${currentLabel}`}
      </button>

      {open ? (
        <div className="mt-2 space-y-1 rounded-2xl border border-white/10 bg-black/10 p-2">
          {OPTIONS.map((option) => {
            const active = option.value === currentTheme;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option.value)}
                disabled={isPending}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                  active
                    ? "bg-cyan-400/10 text-cyan-100"
                    : "text-white/75 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{option.label}</span>
                <span className="text-xs opacity-70">{option.short}</span>
              </button>
            );
          })}

          {error ? (
            <div className="rounded-xl border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-xs text-rose-200">
              {error}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

