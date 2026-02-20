// app/mirror/irm-03/check/page.tsx
import IRM03CheckClient from "@/components/mirror/IRM03CheckClient";
import { getLangFromRequest } from "@/lib/lang";
import type { Lang } from "@/lib/lang";
import ContextPinger from "@/components/mirror/ContextPinger";

export default async function Page() {
  const lang: Lang = await getLangFromRequest();

  return <IRM03CheckClient lang={lang} />;
}

