// app/mirror/irm-01/pace/page.tsx
import { cookies } from "next/headers";
import PaceClient from "@/components/mirror/irm01/PaceClient";

function normalizeLang(v?: string | null): "en" | "de" | "zh" {
  return v === "de" || v === "zh" ? v : "en";
}

export default async function Page() {
  const c = await cookies();
  const lang = normalizeLang(c.get("lang")?.value);
  return <PaceClient lang={lang} />;
}

