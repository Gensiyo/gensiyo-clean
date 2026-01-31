// src/pages/learn/school/[slug].tsx
import { MDXRemote } from "next-mdx-remote";
import type { GetStaticPaths, GetStaticProps } from "next";
import { buildStaticPaths, buildStaticProps } from "@/lib/mdx";

export default function CoursePage({ mdxSource, frontMatter }: any) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 prose dark:prose-invert">
      <h1>{frontMatter?.title ?? frontMatter?.metaTitle ?? frontMatter?.slug}</h1>
      <MDXRemote {...mdxSource} />
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
  return buildStaticPaths(locales);
};

export const getStaticProps: GetStaticProps = async (ctx) => {
  return buildStaticProps(ctx as any);
};

