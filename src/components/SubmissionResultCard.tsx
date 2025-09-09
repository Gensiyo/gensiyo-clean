// src/components/SubmissionResultCard.tsx
import Link from "next/link";

type Props = {
  ok: boolean;
  score?: number;
  total?: number;
  accuracy?: number; // 0~100
  onReset?: () => void;
  nextHref?: string; // 例如 "/products/mirror/beta"
};

export default function SubmissionResultCard({
  ok,
  score,
  total,
  accuracy,
  onReset,
  nextHref = "/products/mirror/beta",
}: Props) {
  return (
    <div
      className={`rounded-2xl border p-6 mt-6 ${
        ok
          ? "border-green-200 bg-green-50"
          : "border-red-200 bg-red-50"
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">
          {ok ? "提交成功" : "提交失败"}
        </h3>
        <span className={`text-sm px-2 py-1 rounded ${
          ok ? "bg-green-600 text-white" : "bg-red-600 text-white"
        }`}>
          {ok ? "OK" : "ERROR"}
        </span>
      </div>

      {ok ? (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Metric label="得分" value={typeof score === "number" ? String(score) : "-"} />
          <Metric label="题目数" value={typeof total === "number" ? String(total) : "-"} />
          <Metric label="准确率" value={typeof accuracy === "number" ? `${accuracy.toFixed(0)}%` : "-"} />
        </div>
      ) : (
        <p className="mt-3 text-sm text-gray-700">
          提交时出现问题，请稍后重试。如果持续失败，请联系我们。
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {ok ? (
          <>
            <Link
              href={nextHref}
              className="px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
            >
              进入 Beta 训练
            </Link>
            <Link
              href="/products/mirror"
              className="px-5 py-3 rounded-xl border border-gray-300 text-gray-800 hover:bg-gray-50"
            >
              返回 Mirror 概览
            </Link>
            <Link
              href="/pricing"
              className="px-5 py-3 rounded-xl border border-blue-200 text-blue-700 hover:bg-blue-50"
            >
              查看价格
            </Link>
            {onReset && (
              <button
                onClick={onReset}
                className="px-5 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                重新测试
              </button>
            )}
          </>
        ) : (
          <>
            <button
              onClick={onReset}
              className="px-5 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-black"
            >
              重试提交
            </button>
            <Link
              href="/contact"
              className="px-5 py-3 rounded-xl border border-gray-300 text-gray-800 hover:bg-gray-50"
            >
              联系支持
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white border border-gray-200 p-4 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

