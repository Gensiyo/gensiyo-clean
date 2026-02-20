import { getLangFromRequest } from "@/lib/lang";
import AttentionField from "@/components/gen-invest/AttentionField";
import ClimateMemoryCard from "@/components/gen-invest/ClimateMemoryCard";

export default async function Page() {
  const lang = await getLangFromRequest();
  return (
    <>
      <AttentionField lang={lang} />
      <div className="mx-auto max-w-4xl px-6 pb-12">
        <ClimateMemoryCard lang={lang} />
      </div>
    </>
  );
}

