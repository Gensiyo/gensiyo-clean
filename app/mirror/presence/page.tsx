"use client";

// app/mirror/presence/page.tsx
import { useLang } from "@/lib/lang/clientLang";
import PresenceClient from "@/components/mirror/PresenceClient";

export default async function Page() {
  const lang = await useLang();
  return <PresenceClient lang={lang} />;
}

