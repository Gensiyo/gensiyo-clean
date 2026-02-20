// app/mirror/irm-01/check/page.tsx
import IRM01CheckClient from "@/components/mirror/IRM01CheckClient";
import ContextPinger from "@/components/mirror/ContextPinger";
import { getLangFromRequest, type Lang } from "@/lib/lang";

export default async function Page() {
  const lang: Lang = await getLangFromRequest();

  return (
    <>
      <ContextPinger
        path="/mirror/irm-01/check"
        runtime="mirror"
        moduleSlug="irm-01"
        title="IRM-01"
        subtitle="Decision Driver"
        presenceWeight={0.8}
      />
      <IRM01CheckClient lang={lang} />
    </>
  );
}

