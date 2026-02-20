// app/mirror/irm-01/page.tsx
import IRM01IntroClient from "@/components/mirror/IRM01IntroClient";
import { getLangFromRequest } from "@/lib/lang";

export default async function Page() {
  const lang = await getLangFromRequest();
  return <IRM01IntroClient lang={lang} />;
}

