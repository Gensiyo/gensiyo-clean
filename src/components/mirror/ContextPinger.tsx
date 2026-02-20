// src/components/mirror/ContextPinger.tsx
"use client";

import { useEffect } from "react";
import { upsertContext } from "@/lib/mirror/cockpitStorage";

export default function ContextPinger(props: {
  path: string;
  runtime: "mirror" | "learn" | "method" | "org" | "connect" | "home" | "about";
  moduleSlug?: string;
  title?: string;
  subtitle?: string;
  presenceWeight?: number; // 0..1
}) {
  useEffect(() => {
    upsertContext({
      path: props.path,
      runtime: props.runtime,
      moduleSlug: props.moduleSlug,
      title: props.title,
      subtitle: props.subtitle,
      presenceWeight: props.presenceWeight,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.path]);

  return null;
}

