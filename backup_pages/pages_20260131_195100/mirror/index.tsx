// src/pages/mirror/index.tsx
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";

type Step = { icon?: string; title: string; desc: string };
type Version = { name: string; badge?: string; desc: string; cta: string };

export default function MirrorIndex() {
  const { t } = useTranslation(["mirror", "common", "footer"]);

  const m = (key: string, fallback = "") => t(`mirror:${key}`, fallback);

  // 安全获取对象
  const getObj = <T,>(key: string, fallback: T): T => {
    const data = t(`mirror:${key}`, { returnObjects: true }) as unknown;
    return (data && typeof data === "object" ? (data as T) : fallback);
    // 若翻译缺失，不会报错
  };

  const steps = getObj<Record<"alpha" | "beta" | "pro", Step>>("steps", {
    alpha: { icon: "🪞", title: "Alpha · 觉察", desc: "" },
    beta: { icon: "🎯", title: "Beta · 元认知训练", desc: "" },
    pro:  { icon: "🤝", title: "Pro/Enterprise · 集体智能", desc: "" },
  });

  const versions = getObj<Record<"alpha" | "beta" | "pro" | "enterprise", Version>>("versions", {
    alpha: { name: "Alpha", badge: "Free", desc: "", cta: "Start" },
    beta: { name: "Beta",  badge: "New",  desc: "", cta: "Enter" },
    pro:  { name: "Pro",   badge: "Hot",  desc: "", cta: "Request Trial" },
    enterprise: { name: "Enterprise", badge: "SLA", desc: "", cta: "Enterprise Consulting" },
  });

  return (
    <>
      <Head>
        <title>{t("common:site.title", "Gensiyo")} · Mirror</title>
        <meta name="description" content={m("hero.subtitle")} />
      </Head>

      <section className="max-w-7xl mx-auto px-4">
        {/* Hero */}
        <section className="py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-5xl font-bold">{m("hero.title")}</h1>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">{m("hero.subtitle")}</p>
            <p className="mt-4 italic text-gray-500 dark:text-gray-400">{m("hero.welcome")}</p>
            <div className="mt-6 flex gap-4">
              <Link href="/mirror/alpha" className="btn-primary">
                {m("hero.cta_start")}
              </Link>
              <Link href="#mission" className="btn-secondary">
                {m("hero.cta_mission")}
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border shadow-lg">
            <Image
              src="/assets/logos/gensiyo-mirror.jpg"
              alt="Mirror Hero"
              width={1200}
              height={900}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        </section>

        {/* Steps */}
        <section className="py-14">
          <h2 className="text-3xl font-semibold">{m("steps.title")}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{m("steps.subtitle")}</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {(["alpha", "beta", "pro"] as const).map((key) => {
              const s = steps[key];
              return (
                <div key={key} className="p-6 bg-white dark:bg-slate-800 rounded-2xl border">
                  <div className="text-4xl">{s.icon}</div>
                  <h3 className="mt-2 text-xl font-medium">{s.title}</h3>
                  <p className="mt-1 text-gray-700 dark:text-gray-300">{s.desc}</p>
                  <div className="mt-4">
                    <Link
                      href={key === "alpha" ? "/mirror/alpha" : key === "beta" ? "/mirror/beta" : "/mirror/pro"}
                      className="btn-secondary"
                    >
                      {m("steps.learn_more", "Learn More")}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Versions */}
        <section className="py-14">
          <h2 className="text-3xl font-semibold">{m("versions.title")}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{m("versions.subtitle")}</p>

          <div className="mt-8 grid md:grid-cols-4 gap-6">
            {([
              { key: "alpha", href: "/mirror/alpha" },
              { key: "beta", href: "/mirror/beta" },
              { key: "pro", href: "/mirror/pro" },
              { key: "enterprise", href: "/mirror/enterprise" },
            ] as const).map(({ key, href }) => {
              const v = versions[key];
              return (
                <div key={key} className="p-6 border rounded-2xl hover:shadow-lg transition">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-semibold">{v.name}</span>
                    {v.badge && (
                      <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded">{v.badge}</span>
                    )}
                  </div>
                  <p className="mt-3 text-gray-700 dark:text-gray-300">{v.desc}</p>
                  <div className="mt-4">
                    <Link href={href} className="btn-primary">
                      {v.cta}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Path */}
        <section className="py-14">
          <h2 className="text-3xl font-semibold">{m("path.title")}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{m("path.subtitle")}</p>
          <div className="mt-6">
            <Link href="/mirror/path" className="btn-secondary">
              {m("path.cta.view", "View")}
            </Link>
          </div>
        </section>

        {/* Roadmap */}
        <section id="mission" className="py-16 text-center">
          <h2 className="text-3xl font-semibold">{m("roadmap.title")}</h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400">{m("roadmap.desc")}</p>
          <div className="mt-6">
            <Link href="/mirror/alpha" className="btn-primary">
              {m("roadmap.cta")}
            </Link>
          </div>
        </section>
      </section>
    </>
  );
}

