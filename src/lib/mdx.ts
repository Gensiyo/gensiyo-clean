// src/lib/mdx.ts
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { serialize } from "next-mdx-remote/serialize";

const CONTENT_ROOT = path.join(process.cwd(), "src/content/learn");

export function getAllCourseSlugs(locale = "zh") {
  const dir = path.join(CONTENT_ROOT, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function getCourseMdx(locale: string, slug: string) {
  const filePath = path.join(CONTENT_ROOT, locale, `${slug}.mdx`);
  const source = fs.readFileSync(filePath, "utf-8");
  const { content, data: frontMatter } = matter(source);
  const mdxSource = await serialize(content, { scope: frontMatter });
  return { mdxSource, frontMatter };
}

export async function buildStaticPaths(locales = ["en", "zh", "de"]) {
  const paths: { params: { slug: string }; locale?: string }[] = [];
  for (const lng of locales) {
    const slugs = getAllCourseSlugs(lng);
    slugs.forEach((slug) => paths.push({ params: { slug }, locale: lng }));
  }
  return { paths, fallback: false as const };
}

export async function buildStaticProps(ctx: { params?: { slug?: string }; locale?: string }) {
  const slug = ctx.params?.slug!;
  const locale = ctx.locale ?? "zh";
  const { mdxSource, frontMatter } = await getCourseMdx(locale, slug);
  return {
    props: { mdxSource, frontMatter, locale },
  };
}

