// app/gen-invest/presence/page.tsx
import { getLangFromRequest } from "@/lib/lang";
import PresenceClient from "@/components/gen-invest/PresenceClient";

export default async function Page() {
  const lang = await getLangFromRequest();
  return <PresenceClient lang={lang} />;
}

