import { useState } from "react";
import Head from "next/head";
import Link from "next/link";

export default function EnterpriseContactPage() {
  const [form, setForm] = useState({ company: "", email: "", size: "", use_case: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const base = process.env.NEXT_PUBLIC_API_BASE;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    setErr(null);
    try {
      const res = await fetch(`${base}/api/v1/mirror/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || "提交失败");
      setMsg(data?.message || "已提交");
    } catch (e: any) {
      setErr(e?.message || "网络错误");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>企业咨询 • Mirror Enterprise</title>
      </Head>
      <section className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-lg mx-auto px-4 py-12">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-6">联系销售（企业咨询）</h1>
          <p className="text-gray-700 mb-8">
            提交你的需求，我们将在 <strong>1-2 个工作日</strong> 内与您联系。
          </p>

          <form onSubmit={submit} className="bg-white border rounded-2xl p-6 space-y-4 shadow-sm">
            <div>
              <label className="block text-sm font-medium text-gray-700">公司名称</label>
              <input
                className="mt-1 w-full border rounded-lg px-3 py-2"
                value={form.company}
                onChange={(e) => setForm((s) => ({ ...s, company: e.target.value }))}
                placeholder="例如：Gensiyo Inc."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">工作邮箱</label>
              <input
                type="email"
                className="mt-1 w-full border rounded-lg px-3 py-2"
                value={form.email}
                onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                placeholder="name@company.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">公司规模（可选）</label>
              <select
                className="mt-1 w-full border rounded-lg px-3 py-2 bg-white"
                value={form.size}
                onChange={(e) => setForm((s) => ({ ...s, size: e.target.value }))}
              >
                <option value="">未选择</option>
                <option value="1-10">1-10</option>
                <option value="11-50">11-50</option>
                <option value="51-200">51-200</option>
                <option value="200+">200+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">主要使用场景（可选）</label>
              <textarea
                className="mt-1 w-full border rounded-lg px-3 py-2"
                rows={4}
                placeholder="简单描述你的目标与约束，例如：私有化部署、审计追踪、跨区域多租户..."
                value={form.use_case}
                onChange={(e) => setForm((s) => ({ ...s, use_case: e.target.value }))}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? "提交中..." : "提交咨询"}
            </button>

            {msg && <div className="text-green-700 bg-green-50 border border-green-200 rounded-lg p-3">{msg}</div>}
            {err && <div className="text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">{err}</div>}
          </form>

          <div className="mt-6 text-center">
            <Link href="/mirror/enterprise" className="text-gray-700 hover:underline">← 返回 Mirror Enterprise</Link>
          </div>
        </div>
      </section>
    </>
  );
}

