"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLanguageAction } from "@/server/actions/setLanguageAction";

type LanguageValue = "English" | "Deutsch" | "中文";

type LanguageSwitcherMenuProps = {
  currentLanguage: LanguageValue;
  currentLabel: string;
};

const OPTIONS: Array<{
  value: LanguageValue;
  label: string;
  short: string;
}> = [
  { value: "English", label: "English", short: "EN" },
  { value: "Deutsch", label: "Deutsch", short: "DE" },
  { value: "中文", label: "中文", short: "ZH" },
];

export function LanguageSwitcherMenu({
  currentLanguage,
  currentLabel,
}: LanguageSwitcherMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleSelect(language: LanguageValue) {
    if (language === currentLanguage) {
      setOpen(false);
      return;
    }

    startTransition(async () => {
      setError(null);

      const result = await setLanguageAction(language);

      if (result.ok) {
        setOpen(false);
        router.refresh();
      } else {
        setError(result.error ?? "Failed to update language.");
      }
    });
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        disabled={isPending}
        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/75 hover:bg-white/10 disabled:opacity-50"
      >
        {isPending ? "..." : currentLabel}
      </button>

      {open ? (
        <div className="absolute right-0 top-11 z-50 w-40 rounded-2xl border border-white/10 bg-[#0F1522] p-2 shadow-2xl">
          <div className="space-y-1">
            {OPTIONS.map((option) => {
              const active = option.value === currentLanguage;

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
          </div>

          {error ? (
            <div className="mt-2 rounded-xl border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-xs text-rose-200">
              {error}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

