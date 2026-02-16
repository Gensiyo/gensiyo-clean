// app/mirror/irm-02/page.tsx
import { getLangFromRequest } from "@/lib/lang";
import IRM02Client from "@/components/mirror/IRM02Client";
import { getIRM02Dict } from "@/lib/i18n/mirror-irm02";

export default async function IRM02Page() {
  const lang = await getLangFromRequest(); // "en" | "de" | "zh"
  const t = getIRM02Dict(lang);

  return <IRM02Client t={t} />;
}

