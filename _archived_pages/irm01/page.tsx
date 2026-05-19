// app/mirror/irm01/page.tsx
import { cookies } from "next/headers";
import type { Lang } from "@/lib/irm01";
import IRM01Flow from "@/components/mirror/irm01/IRM01Flow";

function normalizeLang(v?: string | null): Lang | null {
  if (v === "en" || v === "de" || v === "zh") return v;
  return null;
}

export default async function IRM01Page() {
  const c = await cookies();
  const lang: Lang = normalizeLang(c.get("lang")?.value) ?? "en";
  return <IRM01Flow lang={lang} />;
}

