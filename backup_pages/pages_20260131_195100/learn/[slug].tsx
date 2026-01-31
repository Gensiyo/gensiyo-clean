import Head from "next/head";
import { GetStaticPaths, GetStaticProps } from "next";
import { MDXRemote } from "next-mdx-remote";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import MDXComponents from "@/components/mdx/MDXComponents";
import { loadMdx } from "@/lib/mdx";
import { listSlugs, getAllLocales } from "@/lib/content";

export default function LearnArticle({ source, frontmatter }: any) {
  const title = `${frontmatter?.title || "Learn"} | Gensiyo`;
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={frontmatter?.description || ""} />
      </Head>
      <article className="max-w-3xl mx-auto px-4 py-10 prose dark:prose-invert">
        <h1>{frontmatter?.title}</h1>
        {frontmatter?.readingTime && (
          <p className="text-sm opacity-70">⏱ {frontmatter.readingTime} min</p>
        )}
        <MDXRemote {...source} components={MDXComponents} />
      </article>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
  const slugs = listSlugs("learn", locales || getAllLocales());
  const paths =
    (locales || getAllLocales()).flatMap((lng) =>
      slugs.map((slug) => ({ params: { slug }, locale: lng }))
    );
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
  const slug = String(params?.slug);
  const { source, frontmatter } = await loadMdx("learn", slug, locale || "en");
  return {
    props: {
      ...(await serverSideTranslations(locale || "en", ["common", "learn"])),
      source,
      frontmatter
    }
  };
};

