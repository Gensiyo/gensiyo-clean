"use client";

// app/about/roadmap/page.tsx
import { useLang } from "@/lib/lang/clientLang";
import MDXPage from "@/components/MDXPage";
import RoadmapMap from "@/components/RoadmapMap";

export default async function RoadmapPage() {
  const lang = await useLang();

  // 这里不强依赖 md 内容：没有 md 也能工作。
  // 如果你想加 md：以后再接 getAboutRoadmapContent(lang) 即可。
  return (
    <div>
      <MDXPage
        title="Roadmap"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={`<p>GENSIYO 2.0 roadmap (visual structure map).</p>`}
      />

      <div className="mx-auto max-w-3xl px-6 pb-16">
        <RoadmapMap lang={lang} />
      </div>
    </div>
  );
}

