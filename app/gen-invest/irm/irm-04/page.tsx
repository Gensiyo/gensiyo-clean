"use client";

// app/gen-invest/irm/irm-04/page.tsx
import { Suspense } from "react";
import { useLang } from "@/lib/lang/clientLang";
import IRM04OrgClient from "@/components/gen-invest/IRM04OrgClient";

function Loading() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="animate-spin-medium text-6xl text-blue-400">⟳</div>
    </div>
  );
}

async function PageInner() {
  const lang = await useLang();
  return <IRM04OrgClient lang={lang} />;
}

export default async function Page() {
  return (
    <Suspense fallback={<Loading />}>
      {/* @ts-expect-error Async Server Component */}
      <PageInner />
    </Suspense>
  );
}

