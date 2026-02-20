// app/mirror/irm-04/check/page.tsx
import IRM04CheckClient from "@/components/mirror/IRM04CheckClient";
import { getLangFromRequest, type Lang } from "@/lib/lang";

export default async function Page() {
  const lang: Lang = await getLangFromRequest();
  return <IRM04CheckClient lang={lang} />;
}

