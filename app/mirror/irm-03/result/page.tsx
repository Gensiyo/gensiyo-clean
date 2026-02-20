import IRM03Client from "@/components/mirror/IRM03Client";
import { getLangFromRequest } from "@/lib/lang";
import ContextPinger from "@/components/mirror/ContextPinger";

export default async function Page() {
  const lang = await getLangFromRequest();
  return <IRM03Client lang={lang} />;
}

