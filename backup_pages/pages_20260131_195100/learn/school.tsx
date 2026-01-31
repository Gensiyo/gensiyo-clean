import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import Head from "next/head";
import type { GetStaticProps } from "next";
import { useTranslation } from "react-i18next"; // ✅ 使用 react-i18next

type CourseMeta = {
  slug: string;
  title: string;
  author?: string;
  level?: string;
  duration?: string;
  tags?: string[];
  fileSlug: string;
};

type Props = {
  courses: CourseMeta[];
  locale: string;
};

export default function LearnSchool({ courses, locale }: Props) {
  const { t, i18n } = useTranslation(); // 默认 common 命名空间
  // 若需要，保持语言与页面 locale 同步（可选）
  if (locale && i18n.language !== locale) {
    // 非阻塞同步（客户端渲染时生效）
    i18n.changeLanguage(locale);
  }

  const pageTitle = `${t("nav.learn", "Learn")} · ${t("site.title", "Gensiyo")}`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={t("learn.school_desc", "学习中心")} />
      </Head>

      <div className="min-h-[60vh] bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold">
              {t("learn.school_title", "School · Learning Center")}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              {t("learn.school_intro", "Courses carefully selected by the platform and creators")}
            </p>
          </header>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => (
              <article
                key={c.fileSlug}
                className="rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  {(c.level || "Level") + " · " + (c.duration || "—")}
                </div>
                <h2 className="text-lg font-semibold mb-2 line-clamp-2">{c.title}</h2>
                {c.tags && c.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {c.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs rounded bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-4">
                  <Link
                    href={`/learn/${c.slug}`}
                    className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {t("learn.cta_start", "开始学习")}
                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10 10.293 6.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                      <path
                        fillRule="evenodd"
                        d="M3 10a1 1 0 011-1h10a1 1 0 110 2H4a1 1 0 01-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {!courses.length && (
            <div className="text-center text-gray-500 dark:text-gray-400 py-20">
              {t("learn.empty", "There are currently no courses.")}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async ({ locale }) => {
  const lang = (locale || "en").split("-")[0];
  const dir = path.join(process.cwd(), "src/content/learn", lang);

  let courses: CourseMeta[] = [];
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
    courses = files
      .map((file) => {
        const full = path.join(dir, file);
        const raw = fs.readFileSync(full, "utf-8");
        const { data } = matter(raw);
        const fm = (data || {}) as any;
        return {
          slug: fm.slug || file.replace(/\.mdx$/, ""),
          title: fm.title || file.replace(/\.mdx$/, ""),
          author: fm.author || "",
          level: fm.level || "",
          duration: fm.duration || "",
          tags: Array.isArray(fm.tags) ? fm.tags : [],
          fileSlug: file.replace(/\.mdx$/, ""),
        } as CourseMeta;
      })
      .sort((a, b) => a.fileSlug.localeCompare(b.fileSlug));
  }

  return {
    props: {
      courses,
      locale: lang,
    },
    revalidate: 60,
  };
};

