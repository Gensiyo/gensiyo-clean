// app/mirror/cockpit/page.tsx
import { getLangFromRequest } from "@/lib/lang";
import CockpitClient from "@/components/mirror/CockpitClient";

type SP = Record<string, string | string[] | undefined>;

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<SP> | SP;
}) {
  const lang = await getLangFromRequest();

  // ✅ Next 15.5：有时 searchParams 是 Promise
  const sp = (searchParams && typeof (searchParams as any).then === "function")
    ? await (searchParams as Promise<SP>)
    : (searchParams as SP | undefined);

  const mode = typeof sp?.mode === "string" ? sp.mode : "";

  return <CockpitClient lang={lang} mode={mode} />;
}

