// src/pages/mirror/awareness/start.tsx
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Task = {
  id: string;
  title: string;
  prompt: string;
  type: "single" | "text";
  options?: string[];
};

export default function AwarenessStart() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  useEffect(() => {
    let mounted = true;
    fetch("/api/v1/training/tasks?date=today")
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        setTasks(data.tasks || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ 拉取任务失败:", err);
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleChange = (task: Task, value: any) => {
    setAnswers((prev) => ({ ...prev, [task.id]: value }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const resp = await fetch("/api/v1/training/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: today, answers }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data?.error || "提交失败");
      setSavedId(data.id);
      alert("✅ 已保存今日任务进度！");
    } catch (e: any) {
      console.error(e);
      alert("❌ 提交失败，请稍后再试。");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold mb-4">今日认知觉察任务</h1>
        <p className="text-gray-600">加载中…</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">今日认知觉察任务</h1>
        <p className="text-gray-600">日期：{today}</p>
      </div>

      <div className="space-y-6">
        {tasks.map((task) => (
          <div key={task.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold">{task.title}</h2>
                <p className="text-gray-700 mt-1">{task.prompt}</p>
              </div>
              <span className="text-xs text-gray-500 px-2 py-0.5 rounded-full border">
                {task.type.toUpperCase()}
              </span>
            </div>

            {/* 作答区域 */}
            <div className="mt-4">
              {task.type === "single" && (
                <ul className="space-y-2">
                  {task.options?.map((opt) => {
                    const name = task.id;
                    return (
                      <li key={opt}>
                        <label className="inline-flex items-center gap-2">
                          <input
                            type="radio"
                            name={name}
                            value={opt}
                            checked={answers[task.id] === opt}
                            onChange={() => handleChange(task, opt)}
                          />
                          <span>{opt}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              )}

              {task.type === "text" && (
                <textarea
                  rows={4}
                  className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="写下你的思考…"
                  value={answers[task.id] ?? ""}
                  onChange={(e) => handleChange(task, e.target.value)}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-3">
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="inline-flex items-center px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {submitting ? "提交中…" : "提交"}
        </button>

        {savedId && (
          <Link
            href={`/report/${savedId}`}
            className="inline-flex items-center px-5 py-3 rounded-xl border border-gray-300 hover:bg-gray-50"
          >
            查看报告
          </Link>
        )}
      </div>
    </div>
  );
}

