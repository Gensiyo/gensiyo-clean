// app/mirror/irm-03/page.tsx
import { getLangFromRequest } from "@/lib/lang";
import { getIRM03Dict } from "@/lib/i18n/mirror-irm03";
import IRM03Client from "@/components/mirror/IRM03Client";

export default async function IRM03Page() {
  const lang = await getLangFromRequest();
  const t = getIRM03Dict(lang);

  return <IRM03Client t={t} lang={lang} />;
}

