// app/mirror/irm-01/check/page.tsx
import { getLangFromRequest } from "@/lib/lang";
import { getIRM01Dict } from "@/lib/i18n/mirror-irm01";
import IRM01CheckClient from "@/components/mirror/IRM01CheckClient";

export default async function IRM01CheckPage() {
  const lang = await getLangFromRequest();
  const t = getIRM01Dict(lang);

  return <IRM01CheckClient t={t} />;
}

