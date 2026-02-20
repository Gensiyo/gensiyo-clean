// app/mirror/[slug]/page.tsx
import MDXPage from "@/components/MDXPage";
import { getContent } from "@/lib/mdx";
import { getLangFromRequest, type Lang } from "@/lib/lang";
import { redirect } from "next/navigation";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";

export default async function MirrorSlugPage({
  params,
}: {
  params: { slug: string };
}) {
  const lang: Lang = await getLangFromRequest();
  const slug = params.slug;

  // ✅ 这些是“非 MDX 内容页”的保留 slug：不要让动态 MDX 接管
  if (slug === "cockpit") redirect(MIRROR_ROUTES.cockpit);
  if (slug === "mvp") redirect(MIRROR_ROUTES.mvp);
  if (slug === "prelude") redirect("/mirror/prelude");
  if (slug === "questions") redirect(MIRROR_ROUTES.irm04Home); // 你说 questions = IRM-04
  if (slug === "irm-01") redirect(MIRROR_ROUTES.irm01Home);
  if (slug === "irm-02") redirect(MIRROR_ROUTES.irm02Home);
  if (slug === "irm-03") redirect(MIRROR_ROUTES.irm03Home);
  if (slug === "irm-04") redirect(MIRROR_ROUTES.irm04Home);

  // ✅ 其余才当作 mirror/<slug> 的内容模块（MD）
  const doc = await getContent(["mirror", slug], lang);

  return <MDXPage title={doc.meta.title} subtitle={doc.meta.subtitle} html={doc.html} />;
}

