"use client";

import { useMemo } from "react";
import type { Lang } from "@/lib/lang";
import MirrorResultView from "@/components/mirror/MirrorResultView";
import { interpretIRM01 } from "@/lib/mirror/irm01Translator";
import { useAutoLockToCockpit } from "@/components/mirror/useAutoLockToCockpit";

function num01(x: unknown) {
  const n = typeof x === "string" ? Number(x) : Array.isArray(x) ? Number(x[0]) : 0;
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

function dominantLabel(payload: { driver: number; urgency: number; clarity: number }) {
  const { driver, urgency, clarity } = payload;
  const m = Math.max(driver, urgency, clarity);
  if (m === driver) return "∇Φ";
  if (m === urgency) return "Σ";
  return "●";
}

export default function IRM01Client({
  lang,
  searchParams,
}: {
  lang: Lang;
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const payload = useMemo(() => {
    const p = {
      driver: num01(searchParams.driver ?? searchParams.phi ?? searchParams.PHI),
      urgency: num01(searchParams.urgency ?? searchParams.speed),
      clarity: num01(searchParams.clarity ?? searchParams.meta ?? searchParams.stability),
    };
    return { ...p, dominant: dominantLabel(p) };
  }, [searchParams]);

  // ✅ 一行完成：写 modules + mirror last + emit
  useAutoLockToCockpit({
    modKey: "irm01",
    mirrorLastKey: "irm01_last",
    payload,
    options: { locked: true },
  });

  const doc = useMemo(() => {
    return interpretIRM01({ lang, payload, locked: true });
  }, [lang, payload]);

  return <MirrorResultView lang={lang} doc={doc} />;
}

