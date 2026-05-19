"use client";

// app/gen-invest/presence/page.tsx
import { useLang } from "@/lib/lang/clientLang";
import PresenceClient from "@/components/gen-invest/PresenceClient";

export default async function Page() {
  const lang = await useLang();
  return <PresenceClient lang={lang} />;
}

