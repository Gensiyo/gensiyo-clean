import Head from "next/head";
import Link from "next/link";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

type Item = { slug: string; title: string; description?: string; date?: string; readingTime?: number };

export default function LearnIndex({ items }: { items: Item[] }) {
  const pageTitle = "Learn | Gensiyo";
  return (
    <>
      <Head><title>{pageTitle}</title></Head>
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-6">Learn</h1>
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((it) => (
            <Link key={it.slug} href={`/learn/${it.slug}`} className="rounded-xl border p-5 hover:bg-gray-50 dark:hover:bg-slate-800">
              <div className="font-semibold">{it.title}</div>
              {it.description && <p className="text-sm opacity-80 mt-1">{it.description}</p>}
              <div className="text-xs mt-2 opacity-60">{it.date} {it.readingTime ? `· ⏱ ${it.readingTime} min` : ""}</div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  const defaultLocale = "en";
  const baseDir = path.join(process.cwd(), "src", "content", "learn", defaultLocale);
  const items: Item[] = (fs.existsSync(baseDir) ? fs.readdirSync(baseDir) : [])
    .filter(f => f.endsWith(".mdx"))
    .map(f => {
      const slug = f.replace(/\.mdx$/,"");
      const raw = fs.readFileSync(path.join(baseDir,f), "utf8");
      const { data } = matter(raw);
      return {
        slug,
        title: data?.title || slug,
        description: data?.description || "",
        date: data?.date || "",
        readingTime: data?.readingTime || undefined
      };
    });

  return {
    props: {
      ...(await serverSideTranslations(locale || "en", ["common","learn"])),
      items
    }
  };
};

