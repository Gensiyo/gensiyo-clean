import { getLangFromRequest } from "@/lib/lang";
import TimeAllocationClient from "@/components/gen-invest/TimeAllocationClient";

export default async function Page() {
  const lang = await getLangFromRequest();
  return <TimeAllocationClient lang={lang} />;
}

