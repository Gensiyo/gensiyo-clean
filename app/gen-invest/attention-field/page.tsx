"use client";

import { useLang, type Lang } from "@/lib/lang/clientLang";
import Client from "./Client";

export default async function AttentionFieldPage() {
  const lang: Lang = await useLang();

  return <Client lang={lang} />;
}

