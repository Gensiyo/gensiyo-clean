"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/lang";

function Btn({
  lang,
  label,
  active,
  onPick,
}: {
  lang: Lang;
  label: string;
  active: boolean;
  onPick: (l: Lang) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onPick(lang)}
      className={
        "rounded-lg px-2 py-1 text-xs font-semibold transition " +
        (active ? "bg-white/15" : "opacity-80 hover:bg-white/10 hover:opacity-100")
      }
    >
      {label}
    </button>
  );
}

export default function LanguageQuickSwitch({ currentLang }: { currentLang: Lang }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  async function setLang(next: Lang) {
    if (next === currentLang) return;

    await fetch("/api/locale", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ locale: next }), // ✅ 统一字段名：locale
    });

    startTransition(() => {
      router.refresh(); // 让 Server Components 重新按 cookie 渲染
    });
  }

  return (
    <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
      <Btn lang="en" label="EN" active={currentLang === "en"} onPick={setLang} />
      <Btn lang="de" label="DE" active={currentLang === "de"} onPick={setLang} />
      <Btn lang="zh" label="中文" active={currentLang === "zh"} onPick={setLang} />
      {pending ? <span className="ml-1 text-[10px] opacity-60">…</span> : null}
    </div>
  );
}

