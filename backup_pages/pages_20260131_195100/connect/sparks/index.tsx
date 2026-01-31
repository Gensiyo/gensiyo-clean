import Head from "next/head";
import Link from "next/link";
import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

type Post = {
  id: string;
  title: string;
  summary: string;
  createdAt: string; // ISO
  likes: number;
  comments: number;
  tags?: string[];
};

const mock: Post[] = [
  { id:"p1", title:"从镜像到训练：我的 Alpha→Beta 过渡", summary:"把 Alpha 的画像转成 14 天小目标…", createdAt:new Date().toISOString(), likes: 4, comments: 2, tags:["Mirror","Training"]},
  { id:"p2", title:"团队复盘模板分享（可复用）", summary:"OKR 周会如何高效沉淀可迁移经验…", createdAt:new Date(Date.now()-2*86400000).toISOString(), likes: 21, comments: 8, tags:["Retro","Playbook"]},
  { id:"p3", title:"风险偏好与项目推进速度的平衡", summary:"给出三种角色视角的对照分析…", createdAt:new Date(Date.now()-8*86400000).toISOString(), likes: 35, comments: 5, tags:["Decision","Risk"]},
];

function hotScore(p: Post) {
  const ageDays = (Date.now() - new Date(p.createdAt).getTime()) / 86400000;
  // 7 天窗内才参与“热门”
  if (ageDays > 7) return -1;
  return p.likes * 2 + p.comments; // 简单权重：赞*2 + 评*1
}

export default function Sparks() {
  const { t } = useTranslation(["connect", "common"]);
  const [mode, setMode] = useState<"latest"|"hot7">("latest");

  const posts = useMemo(() => {
    if (mode === "latest") {
      return [...mock].sort((a,b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    }
    return [...mock]
      .map(p => ({p,score: hotScore(p)}))
      .filter(x => x.score >= 0)
      .sort((a,b) => b.score - a.score)
      .map(x => x.p);
  }, [mode]);

  return (
    <>
      <Head>
        <title>{t("connect.sparks.title", "Sparks · 认知火花")} | Gensiyo</title>
      </Head>

      <section className="bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {t("connect.sparks.title", "Sparks · 认知火花")}
            </h1>
            <div className="inline-flex rounded-lg border overflow-hidden">
              <button
                className={`px-3 py-1.5 text-sm ${mode==="latest"?"bg-gray-900 text-white":"bg-white dark:bg-slate-800 dark:text-gray-200"}`}
                onClick={() => setMode("latest")}
              >{t("connect.sparks.sort.latest", "最新")}</button>
              <button
                className={`px-3 py-1.5 text-sm border-l ${mode==="hot7"?"bg-gray-900 text-white":"bg-white dark:bg-slate-800 dark:text-gray-200"}`}
                onClick={() => setMode("hot7")}
              >{t("connect.sparks.sort.hot7", "7 天热门")}</button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {posts.map(p => (
              <article key={p.id} className="rounded-2xl border bg-white dark:bg-slate-800 dark:border-slate-700 p-5 shadow-sm">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{p.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{p.summary}</p>
                <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  {new Date(p.createdAt).toLocaleString()}
                  <span className="ml-3">👍 {p.likes}</span>
                  <span className="ml-2">💬 {p.comments}</span>
                </div>
                <Link href="#" className="inline-flex text-sm text-blue-600 dark:text-blue-400 mt-3">Read →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export async function getStaticProps({ locale }: { locale: string }) {
  return { props: { ...(await serverSideTranslations(locale, ["connect","common"])) } };
}

