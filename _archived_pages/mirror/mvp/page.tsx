"use client";

// app/mirror/mvp/page.tsx
import MDXPage from "@/components/MDXPage";
import ContextPinger from "@/components/mirror/ContextPinger";
import { useLang, type Lang } from "@/lib/lang/clientLang";
import { getContent } from "@/lib/mdx";

export default async function Page() {
  const lang: Lang = await useLang();
  const content = await getContent(["mirror", "mvp"], lang);

  const meta = content.meta ?? {};

  return (
    <MDXPage title={meta.title} subtitle={meta.subtitle} html={content.html}>
      <ContextPinger
        path="/mirror/mvp"
        runtime="mirror"
        moduleSlug="mvp"
        title={meta.title}
        subtitle={meta.subtitle}
        presenceWeight={meta.presenceWeight ?? 0.6}
      />
    </MDXPage>
  );
}

