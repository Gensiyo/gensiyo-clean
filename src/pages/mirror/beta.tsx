import Head from "next/head";
import Link from "next/link";

export default function MirrorBetaWelcome() {
  return (
    <>
      <Head>
        <title>Gen-Cog Mirror™ Beta | 认知成长空间</title>
        <meta
          name="description"
          content="进入 Gen-Cog Mirror™ Beta：元认知训练、认知反馈仪表盘、个性化成长路径与社群协作机制，专为认知进化而设计。"
        />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
        <div className="max-w-4xl mx-auto px-4 py-16">
          {/* Hero */}
          <section className="text-center mb-12">
            <div className="inline-flex items-center justify-center text-5xl mb-4">🧠</div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              欢迎来到你的认知成长空间
            </h1>
            <p className="mt-3 text-lg text-gray-700">
              你已进入 <span className="font-semibold">Gen-Cog Mirror™ Beta</span> 版本，
              这是一个专为认知进化而设计的平台。
            </p>
          </section>

          {/* Features */}
          <section className="bg-white/80 backdrop-blur-sm border border-white/60 rounded-3xl shadow-xl p-8 mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-6">🎯 在这里，你将体验：</h2>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <span className="text-indigo-600 mt-0.5">•</span>
                <div>
                  <p className="font-medium text-gray-900">元认知训练</p>
                  <p className="text-gray-600 text-sm">
                    每天一组任务，帮助你反思、规划、监控和优化你的思维方式
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-indigo-600 mt-0.5">•</span>
                <div>
                  <p className="font-medium text-gray-900">认知反馈仪表盘</p>
                  <p className="text-gray-600 text-sm">
                    实时追踪你的成长轨迹，洞察你的思维模式
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-indigo-600 mt-0.5">•</span>
                <div>
                  <p className="font-medium text-gray-900">个性化成长路径</p>
                  <p className="text-gray-600 text-sm">
                    根据你的认知画像，推荐最适合你的训练策略
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-indigo-600 mt-0.5">•</span>
                <div>
                  <p className="font-medium text-gray-900">社群协作机制</p>
                  <p className="text-gray-600 text-sm">
                    与他人分享认知秘籍，参与同行评审，共同进化
                  </p>
                </div>
              </li>
            </ul>
          </section>

          {/* Poetic lines */}
          <section className="mb-10">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">📈 你的认知成长，从今天开始</h3>
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-2xl p-6">
              <p className="text-gray-700">
                每一次训练，都是一次思维的重塑；每一次反思，都是一次认知的觉醒；
                每一次反馈，都是一次进化的起点。
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center">
            <p className="text-gray-700 mb-4">
              🔔 准备好了吗？点击开始你的今日训练任务<br />
              <span className="text-gray-500 text-sm">
                你不是在完成任务，你是在重塑你的思维方式。
              </span>
            </p>
            <Link
              href="/mirror/beta/start" // 你可以把这个路由改到实际的“今日训练”页面
              className="inline-flex items-center justify-center px-7 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-md"
            >
              开始今日训练
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}

