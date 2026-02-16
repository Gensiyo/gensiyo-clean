"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLang } from "@/actions/setLang";
import type { Lang } from "@/lib/mdx";

export default function LangSwitch({ current }: { current: Lang }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  const onPick = (lang: Lang) => {
    start(async () => {
      await setLang(lang);
      router.refresh();
    });
  };

  return (
    <div className="inline-flex gap-2">
      {(["en", "de", "zh"] as const).map((l) => (
        <button
          key={l}
          onClick={() => onPick(l)}
          disabled={pending}
          className={`rounded-md border px-3 py-1 text-sm ${
            current === l ? "bg-black text-white" : "bg-white"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

