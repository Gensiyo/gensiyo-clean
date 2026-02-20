import IRM02Client from "@/components/mirror/IRM02Client";
import { getLangFromRequest } from "@/lib/lang";
import ContextPinger from "@/components/mirror/ContextPinger";

export default async function Page() {
  const lang = await getLangFromRequest();
  return <IRM02Client lang={lang} />;
}

