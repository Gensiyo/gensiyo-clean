"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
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

  if (!segments.length) {
    return `/${nextLocale}`;
  }

  const [, ...rest] = segments;
  return `/${nextLocale}${rest.length ? `/${rest.join("/")}` : ""}`;
}

export function LanguageSwitcherLocalized({
  currentLocale,
  dictionary,
}: {
  currentLocale: AppLocale;
  dictionary: AppDictionary;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSelect(option: (typeof OPTIONS)[number]) {
    startTransition(async () => {
      await setLanguageAction(option.language);
      setOpen(false);
      router.push(swapLocaleInPath(pathname, option.locale));
      router.refresh();
    });
  }

  const current = OPTIONS.find((item) => item.locale === currentLocale) ?? OPTIONS[0];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        disabled={isPending}
        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/75 hover:bg-white/10 disabled:opacity-50"
      >
        {current.short}
      </button>

      {open ? (
        <div className="absolute right-0 top-11 z-50 w-40 rounded-2xl border border-white/10 bg-[#0F1522] p-2 shadow-2xl">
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

