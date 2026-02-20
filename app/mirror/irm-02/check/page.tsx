import IRM02CheckClient from "@/components/mirror/IRM02CheckClient";
import { getLangFromRequest } from "@/lib/lang";
import ContextPinger from "@/components/mirror/ContextPinger";

export default async function Page() {
  const lang = await getLangFromRequest();
  return <IRM02CheckClient lang={lang} />;
}

