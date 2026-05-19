"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Lang = "en" | "de" | "zh";

const LANGS: { key: Lang; label: string }[] = [
  { key: "en", label: "EN" },
  { key: "de", label: "DE" },
  { key: "zh", label: "中文" },
];

function getCookieLang(): Lang {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)lang=([^;]+)/);
  const v = match?.[1] as Lang | undefined;
  return v === "de" || v === "zh" ? v : "en";
}

function setLangCookie(lang: Lang) {
  document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export default function LangSwitch() {
  const router = useRouter();
  const pathname = usePathname();
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    setLang(getCookieLang());
  }, []);

  function change(l: Lang) {
    setLangCookie(l);
    setLang(l);
    router.refresh(); // 让 Server Components 重新读取语言
  }

localStorage.setItem("gensiyo_lang", "zh"); // 或 en / de

  return (
    <div className="flex items-center gap-2 text-sm">
      {LANGS.map((l) => {
        const active = lang === l.key;
        return (
          <button
            key={l.key}
            onClick={() => change(l.key)}
            className={
              active
                ? "font-medium underline underline-offset-4"
                : "opacity-70 hover:opacity-100 transition"
            }
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}

