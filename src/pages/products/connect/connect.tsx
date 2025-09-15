import Head from "next/head";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import Link from "next/link";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";

// 语言配置
const LANGUAGES = {
  en: 'EN',
  zh: '中文', 
  de: 'DE'
} as const;

const AVAILABLE_LOCALES = ['en', 'zh', 'de'] as const;

export default function Connect() {
  const { t } = useTranslation(["connect", "common", "footer"]);
  const router = useRouter();
  
  // 安全地获取路由信息
  const currentLocale = router.locale || 'en';
  const currentPath = router.asPath || '/connect';
  const availableLocales = router.locales || AVAILABLE_LOCALES;

  return (
    <>
      <Head>
        <title>Gen-Connect • {String(t("site.title"))}</title>
        <meta name="description" content="认知协作网络 - 从个人洞察到集体智慧，构建去中心化的认知经济生态" />
      </Head>
        
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* 语言切换器 */}
          <div className="flex justify-end pt-4">
            <div className="flex items-center gap-1 rounded-lg border bg-white/50 backdrop-blur-sm p-1">
              {availableLocales.map((lng) => (
                <Link
                  key={lng}
                  href={currentPath}
                  locale={lng}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    currentLocale === lng 
                      ? 'bg-blue-500 text-white shadow-sm' 
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {LANGUAGES[lng as keyof typeof LANGUAGES] || lng.toUpperCase()}
                </Link>
              ))}
            </div>
          </div>

          {/* Hero Section */}
          <section className="py-16 text-center">
            <div className="mb-8">
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent">
                Gen-Connect™
              </h1>
              <p className="text-2xl text-gray-700 mb-2">认知协作网络</p>
              <p className="text-xl text-gray-600">Cognitive Collaboration Network</p>
            </div>
            
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12">
              从个人洞察到集体智慧，构建去中心化的认知经济生态。
              在这里，思维模式成为数字资产，认知能力转化为协作优势，创新突破通过网络效应指数级扩散。
            </p>

            {/* 认知流程图 */}
            <div className="inline-flex items-center gap-6 bg-white/70 backdrop-blur-sm rounded-3xl px-12 py-6 shadow-lg">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-lg font-semibold text-purple-600">个人镜像</div>
                <div className="text-sm text-gray-600">Mirror</div>
              </div>
              
              <div className="text-4xl text-gray-400">→</div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="text-lg font-semibold text-blue-600">学习成长</div>
                <div className="text-sm text-gray-600">Learn</div>
              </div>
              
              <div className="text-4xl text-gray-400">→</div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-green-500 rounded-2xl flex items-center justify-center mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div className="text-lg font-semibold text-green-600">协作网络</div>
                <div className="text-sm text-gray-600">Connect</div>
              </div>
            </div>
          </section>

          {/* 三大核心模块 */}
          <section className="py-16">
            <h2 className="text-3xl font-bold text-center mb-4">三大核心模块</h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              每个模块都是认知价值创造与流转的重要节点，形成完整的认知经济循环
            </p>

            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* 认知社区 */}
              <div className="group bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 hover:shadow-2xl hover:scale-105 transition-all duration-500">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl mb-6 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">认知社区</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    分享测评洞察、学习路径与协作模版，在开放讨论中获得认知共鸣与突破
                  </p>
                </div>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Mirror 结果分享与解读</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">个性化学习路径交流</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">认知成长同伴匹配</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                    <span className="text-sm">思维模式经验分享</span>
                  </div>
                </div>
                
                <Link 
                  href="/community" 
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-2xl font-medium hover:shadow-xl transition-all duration-300 group-hover:scale-105"
                >
                  <span>进入社区</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

              {/* 认知市场 */}
              <div className="group bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 hover:shadow-2xl hover:scale-105 transition-all duration-500">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-teal-500 rounded-3xl mb-6 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">认知市场</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    认知资产交易平台：购买、出售和定制化认知训练模版、决策框架与思维工具
                  </p>
                </div>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">认知训练模版库</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                    <span className="text-sm">决策框架与工具包</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">定制化认知解决方案</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">认知价值量化评估</span>
                  </div>
                </div>
                
                <Link 
                  href="/connect/marketplace" 
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-teal-500 text-white px-8 py-4 rounded-2xl font-medium hover:shadow-xl transition-all duration-300 group-hover:scale-105"
                >
                  <span>探索市场</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

              {/* 认知实验室 */}
              <div className="group bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 hover:shadow-2xl hover:scale-105 transition-all duration-500">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl mb-6 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">认知实验室</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    个人与团队的私有认知空间，进行思维实验、A/B测试认知策略，构建专属知识图谱
                  </p>
                </div>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm">私有认知实验空间</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-sm">团队协作认知对齐</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">个性化知识图谱构建</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">认知策略 A/B 测试</span>
                  </div>
                </div>
                
                <Link 
                  href="/connect/mylab" 
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-2xl font-medium hover:shadow-xl transition-all duration-300 group-hover:scale-105"
                >
                  <span>启动实验室</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </section>

          {/* 认知经济愿景 */}
          <section className="py-16">
            <div className="bg-gradient-to-br from-purple-100 via-blue-100 to-teal-100 rounded-3xl p-12 text-center">
              <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                构建认知经济生态
              </h2>
              <p className="text-lg text-gray-700 max-w-5xl mx-auto leading-relaxed mb-12">
                从个人认知洞察到集体智慧网络，Gen-Connect 让每个人的认知价值得以量化、交换与放大。
                在这里，思维模式成为数字资产，认知能力转化为协作优势，创新突破通过网络效应指数级扩散。
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">个人认知资产化</div>
                  <p className="text-gray-600">将个人思维模式、决策偏好转化为可量化的认知资产</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">集体智慧网络化</div>
                  <p className="text-gray-600">通过协作网络实现认知价值的流转与放大</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-teal-600 mb-2">创新价值指数化</div>
                  <p className="text-gray-600">利用网络效应实现创新突破的指数级增长</p>
                </div>
              </div>

              <div className="flex justify-center gap-6">
                <Link 
                  href="/auth" 
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-medium hover:shadow-xl transition-all duration-300"
                >
                  开始探索认知网络
                </Link>
                <Link 
                  href="/about" 
                  className="border-2 border-purple-200 text-purple-700 px-8 py-4 rounded-2xl font-medium hover:bg-purple-50 transition-all duration-300"
                >
                  了解更多愿景
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP(["connect"]);

