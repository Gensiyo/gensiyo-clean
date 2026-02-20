import IRM01Client from "@/components/mirror/IRM01Client";
import { getLangFromRequest } from "@/lib/lang";
import ContextPinger from "@/components/mirror/ContextPinger";

export default async function Page() {
  const lang = await getLangFromRequest();
  return <IRM01Client lang={lang} />;
}

