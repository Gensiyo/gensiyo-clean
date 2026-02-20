// app/mirror/irm-04/result/page.tsx
import { getLangFromRequest } from "@/lib/lang";
import IRM04Client from "@/components/mirror/IRM04Client";

export default async function Page({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const lang = await getLangFromRequest();
  return <IRM04Client lang={lang} searchParams={searchParams} />;
}

