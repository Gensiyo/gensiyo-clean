// src/pages/products/mirror/index.tsx
import Link from "next/link";
import { useEffect, useState } from "react";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";

/** 与 saveHistory(category, record) 对应的记录形状（简化版） */
type HistoryRecord = {
  id: string;
  createdAt: number; // 时间戳
  title?: string;
  score?: number;
  total?: number;
  dimensions?: Record<string, number>;
  meta?: Record<string, any>;
};

type Latest = {
  exists: boolean;
  when?: string;
  scoreText?: string;
};

const CATEGORIES = {
  alpha: "mirror-alpha",
  beta: "mirror-beta",
  pro: "mirror-pro",
  enterprise: "mirror-enterprise",
} as const;

function readLatest(category: string): Latest {
  if (typeof window === "undefined") return { exists: false };
  try {
    const raw = window.localStorage.getItem(`history:${category}`);
    if (!raw) return { exists: false };

    const list: HistoryRecord[] = JSON.parse(raw);
    if (!Array.isArray(list) || list.length === 0) return { exists: false };

    // 按时间倒序
    const latest = [...list].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))[0];
    const when = latest.createdAt ? new Date(latest.createdAt).toLocaleString() : "";

    let scoreText: string | undefined;
    if (typeof latest.score === "number" && typeof latest.total === "number") {
      scoreText = `${latest.score} / ${latest.total}`;
    } else if (latest.dimensions && Object.keys(latest.dimensions).length > 0) {
      // 例如 Enterprise 返回维度画像，无总分；显示一个聚合值作为提示
      const vals = Object.values(latest.dimensions);
      const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
      scoreText = `Avg ${avg}`;
    }

    return { exists: true, when, scoreText };
  } catch {
    return { exists: false };
  }
}

function StatRow({ label, value }: { label: string; value?: string }) {
  return (
    <p className="text-sm text-gray-600 flex items-center justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-gray-900">{value ?? "—"}</span>
    </p>
  );
}

export default function MirrorOverview() {
  const { t } = useTranslation(["mirror", "common"]);
  const [alpha, setAlpha] = useState<Latest>({ exists: false });
  const [beta, setBeta] = useState<Latest>({ exists: false });
  const [pro, setPro] = useState<Latest>({ exists: false });
  const [ent, setEnt] = useState<Latest>({ exists: false });

  useEffect(() => {
    setAlpha(readLatest(CATEGORIES.alpha));
    setBeta(readLatest(CATEGORIES.beta));
    setPro(readLatest(CATEGORIES.pro));
    setEnt(readLatest(CATEGORIES.enterprise));
  }, []);

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Gen-Cog Mirror™ 概览</h1>
        <p className="mt-2 text-gray-600">四阶段路径：Alpha（觉察）→ Beta（元认知）→ Pro（高级）→ Enterprise（组织战略）</p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Alpha */}
        <Link
          href="/products/mirror/alpha"
          className="group block rounded-2xl border border-gray-200 bg-white p-5 hover:shadow-md transition"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Alpha · 认知觉察</h3>
            {alpha.exists && (
              <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700">已有记录</span>
            )}
          </div>
          <p className="mt-1 text-sm text-gray-600">10 个基础问题，识别认知偏好与盲区。</p>
          <div className="mt-4 space-y-1">
            <StatRow label="最近成绩" value={alpha.scoreText} />
            <StatRow label="最近时间" value={alpha.when} />
          </div>
          <div className="mt-4 text-blue-600 font-semibold text-sm group-hover:underline">进入测评 →</div>
        </Link>

        {/* Beta */}
        <Link
          href="/products/mirror/beta"
          className="group block rounded-2xl border border-gray-200 bg-white p-5 hover:shadow-md transition"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Beta · 元认知训练</h3>
            {beta.exists && (
              <span className="text-xs px-2 py-1 rounded-full bg-emerald-50 text-emerald-700">已有记录</span>
            )}
          </div>
          <p className="mt-1 text-sm text-gray-600">计划-监控-评估-调节，构建自我调控。</p>
          <div className="mt-4 space-y-1">
            <StatRow label="最近成绩" value={beta.scoreText} />
            <StatRow label="最近时间" value={beta.when} />
          </div>
          <div className="mt-4 text-blue-600 font-semibold text-sm group-hover:underline">进入训练 →</div>
        </Link>

        {/* Pro */}
        <Link
          href="/products/mirror/pro"
          className="group block rounded-2xl border border-gray-200 bg-white p-5 hover:shadow-md transition"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Pro · 高级认知</h3>
            {pro.exists && (
              <span className="text-xs px-2 py-1 rounded-full bg-purple-50 text-purple-700">已有记录</span>
            )}
          </div>
          <p className="mt-1 text-sm text-gray-600">系统思维与战略敏感度的强化训练。</p>
          <div className="mt-4 space-y-1">
            <StatRow label="最近成绩" value={pro.scoreText} />
            <StatRow label="最近时间" value={pro.when} />
          </div>
          <div className="mt-4 text-blue-600 font-semibold text-sm group-hover:underline">开始进阶 →</div>
        </Link>

        {/* Enterprise */}
        <Link
          href="/products/mirror/enterprise"
          className="group block rounded-2xl border border-gray-200 bg-white p-5 hover:shadow-md transition"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Enterprise · 组织战略</h3>
            {ent.exists && (
              <span className="text-xs px-2 py-1 rounded-full bg-amber-50 text-amber-700">已有记录</span>
            )}
          </div>
          <p className="mt-1 text-sm text-gray-600">团队画像、情景推演与决策优选。</p>
          <div className="mt-4 space-y-1">
            <StatRow label="最近画像" value={ent.scoreText} />
            <StatRow label="最近时间" value={ent.when} />
          </div>
          <div className="mt-4 text-blue-600 font-semibold text-sm group-hover:underline">查看沙盘 →</div>
        </Link>
      </section>
    </main>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "zh", ["mirror", "common", "footer"])),
  },
});

