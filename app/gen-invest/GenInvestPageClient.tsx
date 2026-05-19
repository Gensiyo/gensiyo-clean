// app/gen-invest/GenInvestPageClient.tsx
"use client";

import GenInvestHomeClient from "@/components/gen-invest/GenInvestHomeClient";
import { useAppLang } from "@/lib/i18n/useAppLang";

export default function GenInvestPageClient() {
  const lang = useAppLang("zh");
  return <GenInvestHomeClient lang={lang} />;
}

