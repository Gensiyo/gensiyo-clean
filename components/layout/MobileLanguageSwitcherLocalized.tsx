"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { AppDictionary, AppLocale } from "@/i18n/types";
import { setLanguageAction } from "@/server/actions/setLanguageAction";

const OPTIONS: Array<{
  locale: AppLocale;
  language: "English" | "Deutsch" | "中文";
  short: string;
}> = [
  { locale: "en", language: "English", short: "EN" },
  { locale: "de", language: "Deutsch", short: "DE" },
  { locale: "zh", language: "中文", short: "ZH" },
];

function swapLocaleInPath(pathname: string, nextLocale: AppLocale) {
  const segments = pathname.split("/").filter(Boolean);

  if (!segments.length) return `/${nextLocale}`;

  const [, ...rest] = segments;
  return `/${nextLocale}${rest.length ? `/${rest.join("/")}` : ""}`;
}

export function MobileLanguageSwitcherLocalized({
  currentLocale,
  dictionary,
  onDone,
}: {
  currentLocale: AppLocale;
  dictionary: AppDictionary;
  onDone?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const current =
    OPTIONS.find((item) => item.locale === currentLocale) ?? OPTIONS[0];

  function handleSelect(option: (typeof OPTIONS)[number]) {
    startTransition(async () => {
      await setLanguageAction(option.language);
      setOpen(false);
      onDone?.();
      router.push(swapLocaleInPath(pathname, option.locale));
      router.refresh();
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
        {isPending ? "…" : `${dictionary.common.language}: ${current.short}`}
      </button>

      {open ? (
        <div className="mt-2 space-y-1 rounded-2xl border border-white/10 bg-black/10 p-2">
          {OPTIONS.map((option) => (
            <button
              key={option.locale}
              type="button"
              onClick={() => handleSelect(option)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                option.locale === currentLocale
                  ? "bg-cyan-400/10 text-cyan-100"
                  : "text-white/75 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>{option.language}</span>
              <span className="text-xs opacity-70">{option.short}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

