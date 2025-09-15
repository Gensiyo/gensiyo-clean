import Head from "next/head";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import Link from "next/link";
import { useState } from "react";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";

// 语言配置
const LANGUAGES = {
  en: 'EN',
  zh: '中文', 
  de: 'DE'
} as const;

const AVAILABLE_LOCALES = ['en', 'zh', 'de'] as const;

// 示例市场商品数据
const marketplaceItems = [
  {
    id: 1,
    title: "决策偏好分析模版",
    category: "认知模版",
    price: "¥299",
    rating: 4.8,
    downloads: 1240,
    author: "认知科学研究院",
    description: "基于行为经济学的决策偏好识别与优化框架，包含15个测试场景和个性化建议。",
    tags: ["决策框架", "偏好分析", "行为经济学"],
    featured: true
  },
  {
    id: 2,
    title: "团队认知对齐工具包",
    category: "协作工具",
    price: "¥599",
    rating: 4.9,
    downloads: 856,
    author: "TeamSync 工作室",
    description: "帮助团队识别认知差异，建立共同的思维框架和沟通语言。",
    tags: ["团队协作", "认知对齐", "沟通框架"],
    featured: true
  },
  {
    id: 3,
    title: "系统思维训练计划",
    category: "学习路径",
    price: "¥399",
    rating: 4.7,
    downloads: 2180,
    author: "思维研习社",
    description: "21天系统思维能力提升计划，包含实战案例和练习题。",
    tags: ["系统思维", "训练计划", "能力提升"],
    featured: false
  },
  {
    id: 4,
    title: "创新思维激发器",
    category: "思维工具",
    price: "¥199",
    rating: 4.6,
    downloads: 3420,
    author: "创新实验室",
    description: "包含50种创新思维技法和实用工具，适合个人和团队使用。",
    tags: ["创新思维", "头脑风暴", "创意工具"],
    featured: false
  },
  {
    id: 5,
    title: "认知负荷管理策略",
    category: "效率工具",
    price: "¥259",
    rating: 4.8,
    downloads: 1890,
    author: "效率专家团",
    description: "科学管理认知资源，提高工作效率和决策质量的实用策略。",
    tags: ["认知负荷", "效率管理", "注意力"],
    featured: false
  },
  {
    id: 6,
    title: "批判性思维评估框架",
    category: "评估工具",
    price: "¥459",
    rating: 4.9,
    downloads: 724,
    author: "逻辑思维学院",
    description: "全面评估和提升批判性思维能力的专业框架和工具集。",
    tags: ["批判性思维", "逻辑分析", "评估框架"],
    featured: false
  }
];

const categories = ["全部", "认知模版", "协作工具", "学习路径", "思维工具", "效率工具", "评估工具"];

export default function Marketplace() {
  const { t } = useTranslation(["connect", "common", "footer"]);
  const router = useRouter();
  
  const currentLocale = router.locale || 'en';
  const currentPath = router.asPath || '/connect/marketplace';
  const availableLocales = router.locales || AVAILABLE_LOCALES;

  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [searchTerm, setSearchTerm] = useState("");

  // 过滤商品
  const filteredItems = marketplaceItems.filter(item => {
    const matchesCategory = selectedCategory === "全部" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredItems = filteredItems.filter(item => item.featured);
  const regularItems = filteredItems.filter(item => !item.featured);

  return (
    <>
      <Head>
        <title>认知市场 • Gen-Connect • {String(t("site.title"))}</title>
        <meta name="description" content="认知资产交易平台 - 购买、出售和定制化认知训练模版、决策框架与思维工具" />
      </Head>
        
      <main className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50">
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

          {/* 面包屑导航 */}
          <nav className="py-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Link href="/connect" className="hover:text-green-600 transition-colors">Connect</Link>
              <span>/</span>
              <span className="text-green-600 font-medium">认知市场</span>
            </div>
          </nav>

          {/* Hero Section */}
          <section className="py-12 text-center">
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                认知市场
              </h1>
              <p className="text-xl text-gray-700 mb-2">Cognitive Marketplace</p>
              <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
                认知资产交易平台 - 发现、购买和分享高质量的认知训练模版、决策框架与思维工具
              </p>
            </div>

            {/* 统计数据 */}
            <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-2xl font-bold text-green-600 mb-1">1,240+</div>
                <div className="text-sm text-gray-600">认知资产</div>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-2xl font-bold text-teal-600 mb-1">350+</div>
                <div className="text-sm text-gray-600">专业创作者</div>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-2xl font-bold text-blue-600 mb-1">50K+</div>
                <div className="text-sm text-gray-600">总下载量</div>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-2xl font-bold text-purple-600 mb-1">4.8</div>
                <div className="text-sm text-gray-600">平均评分</div>
              </div>
            </div>
          </section>

          {/* 搜索和筛选 */}
          <section className="py-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                {/* 搜索框 */}
                <div className="flex-1">
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="搜索认知资产、工具、模版..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* 分类筛选 */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-xl whitespace-nowrap transition-colors ${
                        selectedCategory === category
                          ? 'bg-green-500 text-white'
                          : 'bg-white/50 text-gray-700 hover:bg-white/80'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 精选推荐 */}
          {featuredItems.length > 0 && (
            <section className="py-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                精选推荐
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {featuredItems.map((item) => (
                  <div key={item.id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-lg">{item.category}</span>
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-lg">精选</span>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                        <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-green-600 mb-1">{item.price}</div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <span>{item.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-500">
                        <span>{item.author}</span> • <span>{item.downloads} 下载</span>
                      </div>
                      <button className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all duration-300">
                        立即购买
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 全部商品 */}
          <section className="py-8">
            <h2 className="text-2xl font-bold mb-6">
              全部认知资产 ({regularItems.length})
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularItems.map((item) => (
                <div key={item.id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-lg">{item.category}</span>
                      <div className="text-lg font-bold text-green-600">{item.price}</div>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      <div className="flex items-center gap-1 mb-1">
                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span>{item.rating}</span>
                        <span>({item.downloads})</span>
                      </div>
                      <div>{item.author}</div>
                    </div>
                    <button className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all duration-300 text-sm">
                      购买
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 text-center">
            <div className="bg-gradient-to-br from-green-100 via-teal-100 to-blue-100 rounded-3xl p-12">
              <h2 className="text-3xl font-bold mb-4">成为认知资产创作者</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                将您的专业知识和思维方法转化为有价值的认知资产，帮助更多人提升认知能力，同时获得收益。
              </p>
              <div className="flex justify-center gap-4">
                <button className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-8 py-4 rounded-2xl font-medium hover:shadow-xl transition-all duration-300">
                  申请成为创作者
                </button>
                <Link href="/connect" className="border-2 border-green-200 text-green-700 px-8 py-4 rounded-2xl font-medium hover:bg-green-50 transition-all duration-300">
                  返回 Connect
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

