import { useTranslation } from "next-i18next";
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import type { GetStaticProps } from "next";
import Layout from '../../components/Layout';
import Link from 'next/link';

export default function LearnOverview() {
  const { t } = useTranslation(['common', 'learn']);

  return (
    <Layout 
      title="Learn - 个性化学习平台"
      description="基于认知科学的个性化学习平台，优化您的学习效果"
    >
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Hero Section */}
          <section className="py-20 text-center">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Gen-Cog Learn
            </h1>
            <p className="text-xl text-gray-700 mb-4">个性化学习平台</p>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12">
              基于认知科学和人工智能，为每个学习者量身定制最适合的学习路径，
              提高学习效率，激发学习潜能。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/learn/school"
                className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-700 transition-colors shadow-lg"
              >
                进入学习中心
              </Link>
              <Link 
                href="/learn/creator"
                className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-50 transition-colors"
              >
                成为创作者
              </Link>
            </div>
          </section>

          {/* Features Overview */}
          <section className="py-16">
            <h2 className="text-4xl font-bold text-center mb-16">Learn 生态系统</h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              
              {/* School 卡片 */}
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🎓</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">School - 学习中心</h3>
                  <p className="text-gray-600 mb-6">
                    个性化的学习体验，智能推荐学习内容，
                    追踪学习进度，优化学习效果。
                  </p>
                </div>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <div>
                      <h4 className="font-semibold">AI 学习路径规划</h4>
                      <p className="text-sm text-gray-600">基于认知测评结果制定个性化学习计划</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <div>
                      <h4 className="font-semibold">智能内容推荐</h4>
                      <p className="text-sm text-gray-600">根据学习风格推荐最适合的学习资源</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <div>
                      <h4 className="font-semibold">学习进度追踪</h4>
                      <p className="text-sm text-gray-600">实时监控学习效果，调整学习策略</p>
                    </div>
                  </div>
                </div>
                
                <Link 
                  href="/learn/school"
                  className="block w-full text-center bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                >
                  探索学习中心
                </Link>
              </div>

              {/* Creator 卡片 */}
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🎨</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Creator - 创作者平台</h3>
                  <p className="text-gray-600 mb-6">
                    为教育工作者和内容创作者提供强大的工具，
                    创建高质量的学习内容。
                  </p>
                </div>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <span className="text-purple-500 mt-1">✓</span>
                    <div>
                      <h4 className="font-semibold">AI 辅助创作</h4>
                      <p className="text-sm text-gray-600">智能生成学习内容，提高创作效率</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-500 mt-1">✓</span>
                    <div>
                      <h4 className="font-semibold">互动内容制作</h4>
                      <p className="text-sm text-gray-600">创建富有吸引力的互动学习体验</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-500 mt-1">✓</span>
                    <div>
                      <h4 className="font-semibold">收益分享机制</h4>
                      <p className="text-sm text-gray-600">创作者可以从优质内容中获得收益</p>
                    </div>
                  </div>
                </div>
                
                <Link 
                  href="/learn/creator"
                  className="block w-full text-center bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors"
                >
                  加入创作者
                </Link>
              </div>
            </div>
          </section>

          {/* How it Works */}
          <section className="py-16">
            <h2 className="text-4xl font-bold text-center mb-16">Learn 如何工作</h2>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "认知测评",
                  description: "通过 Mirror 了解您的学习风格和认知特征",
                  icon: "🔍"
                },
                {
                  step: "02", 
                  title: "个性化规划",
                  description: "AI 为您制定最适合的学习路径和目标",
                  icon: "🎯"
                },
                {
                  step: "03",
                  title: "智能学习",
                  description: "在 School 中体验个性化的学习内容",
                  icon: "📚"
                },
                {
                  step: "04",
                  title: "持续优化",
                  description: "根据学习效果不断调整和完善学习策略",
                  icon: "📈"
                }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-white/50 mb-4 hover:shadow-xl transition-shadow">
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <div className="text-sm text-blue-600 font-bold mb-2">STEP {item.step}</div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Integration with Mirror */}
          <section className="py-16 bg-gradient-to-r from-blue-100 to-green-100 rounded-3xl">
            <div className="text-center px-8">
              <h2 className="text-3xl font-bold mb-6">与 Mirror 完美集成</h2>
              <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
                Learn 平台深度集成 Gen-Cog Mirror 认知测评系统，
                基于您的认知画像提供最精准的学习建议和内容推荐。
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="font-semibold mb-3">🧠 认知驱动的学习</h3>
                  <p className="text-gray-600 text-sm">
                    基于您的认知测评结果，智能匹配最适合的学习方式和内容类型
                  </p>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="font-semibold mb-3">📊 数据驱动的优化</h3>
                  <p className="text-gray-600 text-sm">
                    持续分析学习数据，不断优化个性化算法，提升学习效果
                  </p>
                </div>
              </div>
              
              <div className="mt-8">
                <Link 
                  href="/mirror"
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors mr-4"
                >
                  先做认知测评
                </Link>
                <Link 
                  href="/learn/school"
                  className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors"
                >
                  直接开始学习
                </Link>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="py-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Learn 平台数据</h2>
              <p className="text-gray-600">数据驱动的学习效果验证</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
                <div className="text-sm text-gray-600">学习效率提升</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">200K+</div>
                <div className="text-sm text-gray-600">活跃学习者</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">50K+</div>
                <div className="text-sm text-gray-600">学习内容</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">4.8</div>
                <div className="text-sm text-gray-600">用户评分</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale || 'zh', ['common', 'learn'])),
    },
  };
};

