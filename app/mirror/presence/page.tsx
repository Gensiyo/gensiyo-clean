// app/mirror/presence/page.tsx
import { getLangFromRequest } from "@/lib/lang";
import PresenceClient from "@/components/mirror/PresenceClient";

export default async function Page() {
  const lang = await getLangFromRequest();
  return <PresenceClient lang={lang} />;
}

