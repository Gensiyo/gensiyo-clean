"use client";

import { useLang } from "@/lib/lang/clientLang";
import NewInvestItemClient from "@/components/gen-invest/NewInvestItemClient";

export default async function Page() {
  const lang = await useLang();
  return <NewInvestItemClient lang={lang} />;
}

