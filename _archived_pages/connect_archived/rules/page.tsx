"use client";

import { useLang } from "@/lib/lang/clientLang";
import { getConnectRulesContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";
import AgreeContinue from "@/components/connect/AgreeContinue";

export default async function ConnectRulesPage({
  searchParams,
}: {
  searchParams?: Promise<{ next?: string }>;
}) {
  const lang = await useLang();
  const content = await getConnectRulesContent(lang);

  const sp = (await searchParams) ?? {};
  const next = (sp.next || "/connect/board").trim();

  return (
    <div>
      <MDXPage title="Rules & Ethos" subtitle={`Language: ${lang.toUpperCase()}`} html={content.html} />

      <div className="mx-auto max-w-3xl px-6 pb-10 space-y-3">
        <p className="text-sm opacity-75">
          This does not record your attitude. It only enables this session to continue.
        </p>

        {/* 关键：把 next 交给按钮组件 */}
        {/* AgreeContinue 会从 URL 的 ?next= 读取，所以这里不用再传 */}
        <AgreeContinue defaultNext={next} />
      </div>
    </div>
  );
}


