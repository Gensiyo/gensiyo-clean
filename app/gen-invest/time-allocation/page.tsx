"use client";

// app/gen-invest/time-allocation/page.tsx
import { useLang, type Lang } from "@/lib/lang/clientLang";
import TimeAllocationClient from "@/components/gen-invest/TimeAllocationClient";

export default async function Page() {
  const lang: Lang = await useLang();
  return <TimeAllocationClient lang={lang} />;
}

