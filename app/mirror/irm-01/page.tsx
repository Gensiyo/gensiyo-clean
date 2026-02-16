// app/mirror/irm-01/page.tsx
import { getLangFromRequest } from "@/lib/lang";
import { getIRM01Dict } from "@/lib/i18n/mirror-irm01";
import IRM01Client from "@/components/mirror/IRM01Client";

export default async function IRM01Page() {
  const lang = await getLangFromRequest();
  const t = getIRM01Dict(lang);
 <IRM01Client t={t} lang={lang} />

  return <IRM01Client t={t} />;
}

