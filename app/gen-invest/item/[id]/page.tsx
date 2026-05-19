"use client";

// app/gen-invest/item/[id]/page.tsx
import { useLang } from "@/lib/lang/clientLang";
import InvestItemClient from "@/components/gen-invest/InvestItemClient";

export default async function Page({ params }: { params: { id: string } }) {
  const lang = await useLang();
  return <InvestItemClient lang={lang} id={params.id} />;
}

