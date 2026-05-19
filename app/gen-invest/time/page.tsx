"use client";

import { useLang } from "@/lib/lang/clientLang";
import TimeAllocationClient from "@/components/gen-invest/TimeAllocationClient";

export default async function Page() {
  const lang = await useLang();
  return <TimeAllocationClient lang={lang} />;
}

