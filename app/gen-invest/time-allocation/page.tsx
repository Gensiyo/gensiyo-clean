// app/gen-invest/time-allocation/page.tsx
import { getLangFromRequest, type Lang } from "@/lib/lang";
import TimeAllocationClient from "@/components/gen-invest/TimeAllocationClient";

export default async function Page() {
  const lang: Lang = await getLangFromRequest();
  return <TimeAllocationClient lang={lang} />;
}

