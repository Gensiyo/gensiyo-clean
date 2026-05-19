// src/components/common/LanguageSwitcher.tsx
"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLang } from "@/actions/setLang";
import type { Lang } from "@/lib/mdx";

const LANGS: { key: Lang; label: string }[] = [
  { key: "en", label: "EN" },
  { key: "de", label: "DE" },
  { key: "zh", label: "中文" },
];

export default function LanguageSwitcher({ current }: { current: Lang }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950/60 p-1">
      {LANGS.map((l) => {
        const active = l.key === current;
        return (
          <button
            key={l.key}
            type="button"
            disabled={pending || active}
            onClick={() =>
              startTransition(async () => {
                await setLang(l.key);
                router.refresh(); // 让 Server Component 重新按 cookie 渲染
              })
            }
            className={[
              "px-3 py-1.5 text-sm rounded-lg transition",
              active
                ? "bg-zinc-100 text-zinc-900"
                : "text-zinc-200 hover:bg-zinc-900",
              pending ? "opacity-60" : "",
            ].join(" ")}
            aria-pressed={active}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}

