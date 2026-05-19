"use client";

import { useEffect, useMemo } from "react";
import type { Lang } from "@/lib/lang";
import MirrorResultView from "@/components/mirror/MirrorResultView";
import { interpretIRM03 } from "@/lib/mirror/irm03Translator";
import { upsertModule } from "@/lib/decision/cockpitBus";
import { persistMirrorModule } from "@/lib/mirror/persistMirror";

function num01(x: unknown) {
  const n = typeof x === "string" ? Number(x) : Array.isArray(x) ? Number(x[0]) : 0;
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

export default function IRM03Client({
  lang,
  searchParams,
}: {
  lang: Lang;
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const payload = useMemo(() => {
    return {
      kernel: num01(searchParams.kernel ?? searchParams.stability ?? searchParams.K),
      stress: num01(searchParams.stress ?? searchParams.load ?? searchParams.tension),
      meta: num01(searchParams.meta ?? searchParams.clarity ?? searchParams.awareness),
    };
  }, [searchParams]);

  const doc = useMemo(() => {
    return interpretIRM03({ lang, payload, locked: true });
  }, [lang, payload]);

  useEffect(() => {
    const ts = Date.now();

    try {
      upsertModule("irm03", { locked: true, updatedAt: ts, payload });
    } catch {}

    // ✅ Presence 建议：阈值你可随产品经验调整
    const suggestPresence = payload.kernel <= 0.35 || payload.stress >= 0.7;

    try {
      persistMirrorModule("irm03_last", {
        scale: "micro",
        locked: false,
        suggestPresence,
        payload: { ...payload },
        makeHomework: false,
      });
    } catch {}
  }, [payload]);

  return <MirrorResultView lang={lang} doc={doc} />;
}

