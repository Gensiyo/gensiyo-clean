import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" aria-label="Gensiyo 首页" className="flex items-center">
            <Image
              src="/assets/logos/gensiyo-logo-mit-text.jpg"
              alt="Gensiyo Logo"
              width={120}
              height={28}
              className="h-7 w-auto"
              priority
            />
          </Link>

          <div className="hidden sm:flex gap-4">
            <Link href="/pricing" className="text-sm text-gray-700 hover:text-blue-600">价格</Link>
            <Link href="/community" className="text-sm text-gray-700 hover:text-blue-600">社区</Link>
            <Link
              href="/auth"
              className="text-sm px-3 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700"
            >
              登录/注册
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(v => !v)}
            className="sm:hidden p-2 rounded-md hover:bg-gray-100"
            aria-label="打开导航"
            aria-expanded={mobileOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
        {mobileOpen && (
          <nav className="sm:hidden border-t border-gray-200">
            <div className="max-w-5xl mx-auto px-4 py-2 flex flex-col gap-1">
              <Link href="/about" className="py-2">关于我们</Link>
              <Link href="/products" className="py-2">产品体系</Link>
              <Link href="/pricing" className="py-2">价格</Link>
              <Link href="/community" className="py-2">社区</Link>
              <Link href="/lang" className="py-2">语言切换</Link>
              <Link href="/auth" className="mt-1 py-2 rounded-md bg-blue-600 text-white text-center">登录/注册</Link>
            </div>
          </nav>
        )}
      </header>

      <main className="max-w-5xl mx-auto">
        {/* 1) Hero Section */}
        <section>
          <Image
            src="/assets/sections/hero-section.jpg"
            alt="Maximize Cognitive Potential - Build the Cognitive Economy"
            width={1920}
            height={800}
            className="w-full h-auto object-contain"
            priority
          />
          <div className="px-4 pt-5 pb-8">
            <h1 className="text-2xl font-extrabold text-gray-900">
              Maximize Cognitive Potential
              <span className="block text-blue-700">Build the Cognitive Economy™</span>
            </h1>
            <p className="mt-3 text-gray-700 leading-relaxed">
              <strong>Gensiyo™</strong> — General System of Intelligent Understanding and Orchestration<br/>
              <strong>Gen-DCE-OS™</strong> — Dynamic Cognitive Economic Operating System
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Link href="/get-started" className="w-full sm:w-auto text-center px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">
                Get Started
              </Link>
              <Link href="/learn-more" className="w-full sm:w-auto text-center px-5 py-3 rounded-xl border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50">
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* 2) Cognitive Framework */}
        <section className="bg-white">
          <Image
            src="/assets/sections/cognitive-framework.jpg"
            alt="Gen-DCE-OS Cognitive Empowerment Framework"
            width={1920}
            height={1080}
            className="w-full h-auto object-contain"
          />
          <div className="px-4 pt-5 pb-8">
            <h2 className="text-xl font-bold text-gray-900">认知能力全面提升</h2>
            <p className="mt-2 text-gray-700">通过 Gensiyo，您将全面提升核心认知与软技能</p>
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <Link href="/mirror" className="w-full sm:w-auto text-center px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">
                进入 Mirror
              </Link>
              <Link href="/learn" className="w-full sm:w-auto text-center px-5 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700">
                进入 Learn
              </Link>
            </div>
          </div>
        </section>

        {/* 3) Mirror Assessment */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100">
          <Image
            src="/assets/sections/mirror-assessment.jpg"
            alt="Gen-Cog Mirror Cognitive Assessment"
            width={1920}
            height={800}
            className="w-full h-auto object-contain"
          />
          <div className="px-4 pt-5 pb-8">
            <h2 className="text-xl font-bold text-gray-900">Gen-Cog Mirror™</h2>
            <p className="mt-2 text-gray-700">发现您的认知边界和潜力？</p>
            <ul className="mt-4 space-y-2 text-gray-800">
              <li>• 映射您的思维模式和偏好</li>
              <li>• 识别盲点和成长区域</li>
              <li>• 获得个性化改进洞察</li>
            </ul>
            <div className="mt-5">
              <Link
                href="/mirror/assessment"
                className="inline-block px-6 py-3 rounded-xl bg-yellow-400 text-blue-900 font-semibold hover:bg-yellow-300"
              >
                开始测评
              </Link>
            </div>
          </div>
        </section>

        {/* 4) Final CTA */}
        <section className="bg-gradient-to-br from-slate-900 to-gray-900 text-white">
          <Image
            src="/assets/sections/final-cta.jpg"
            alt="Cognition is Productivity - Join the Cognitive Economy"
            width={1920}
            height={800}
            className="w-full h-auto object-contain"
          />
          <div className="px-4 pt-5 pb-12">
            <h2 className="text-2xl font-extrabold">Cognition is Productivity™</h2>
            <p className="mt-2 text-gray-300">加入认知经济的未来</p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/free-trial" className="w-full text-center px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">
                免费试用
              </Link>
              <Link href="/signup" className="w-full text-center px-5 py-3 rounded-xl bg-cyan-500 text-white font-semibold hover:bg-cyan-600">
                立即注册
              </Link>
              <Link href="/contact" className="w-full text-center px-5 py-3 rounded-xl border border-gray-300 text-gray-100 font-semibold hover:bg-gray-800">
                联系我们
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-10">
        <div className="max-w-5xl mx-auto px-4 text-center text-gray-500">
          © 2024 Gensiyo. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

