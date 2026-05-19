"use client";

import { useEffect, useMemo } from "react";
import type { Lang } from "@/lib/lang";
import MirrorResultView from "@/components/mirror/MirrorResultView";
import { interpretIRM02 } from "@/lib/mirror/irm02Translator";
import { upsertModule } from "@/lib/decision/cockpitBus";
import { persistMirrorModule } from "@/lib/mirror/persistMirror";

function num01(x: unknown) {
  const n = typeof x === "string" ? Number(x) : Array.isArray(x) ? Number(x[0]) : 0;
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

export default function IRM02Client({
  lang,
  searchParams,
}: {
  lang: Lang;
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const payload = useMemo(() => {
    return {
      sigma: num01(searchParams.sigma ?? searchParams.distortion ?? searchParams.S),
      tempo: num01(searchParams.tempo ?? searchParams.pressure ?? searchParams.speed),
      noise: num01(searchParams.noise ?? searchParams.narrative ?? searchParams.media),
    };
  }, [searchParams]);

  const doc = useMemo(() => {
    return interpretIRM02({ lang, payload, locked: true });
  }, [lang, payload]);

  useEffect(() => {
    const ts = Date.now();

    try {
      upsertModule("irm02", { locked: true, updatedAt: ts, payload });
    } catch {}

    try {
      persistMirrorModule("irm02_last", {
        scale: "micro",
        locked: false,
        payload: { ...payload },
        makeHomework: false,
      });
    } catch {}
  }, [payload]);

  return <MirrorResultView lang={lang} doc={doc} />;
}

