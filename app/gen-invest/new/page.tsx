import { getLangFromRequest } from "@/lib/lang";
import NewInvestItemClient from "@/components/gen-invest/NewInvestItemClient";

export default async function Page() {
  const lang = await getLangFromRequest();
  return <NewInvestItemClient lang={lang} />;
}

