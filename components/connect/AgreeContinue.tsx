"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const KEY = "gensiyo.connect.allowed";

export default function AgreeContinue({
  defaultNext = "/connect/board",
}: {
  defaultNext?: string;
}) {
  const router = useRouter();
  const sp = useSearchParams();

  const next = useMemo(() => {
    const n = (sp.get("next") || defaultNext).trim();
    // 最简单的安全限制：只允许站内路径
    if (!n.startsWith("/")) return defaultNext;
    return n;
  }, [sp, defaultNext]);

  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  function onAgree() {
    try {
      sessionStorage.setItem(KEY, "1"); // 只记录“允许会话”，不记录态度/身份
    } catch {}
    router.push(next);
  }

  if (!ready) return null;

  return (
    <button
      type="button"
      onClick={onAgree}
      className="w-full rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
    >
      I agree → continue
    </button>
  );
}

