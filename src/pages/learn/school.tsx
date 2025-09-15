import { useTranslation } from "next-i18next";
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import type { GetStaticProps } from "next";
import Layout from '../../components/Layout';
import Link from 'next/link';

export default function LearnSchool() {
  const { t } = useTranslation(['common', 'learn']);

  return (
    <Layout 
      title="School - 学习中心"
      description="个性化AI学习中心，基于认知科学优化您的学习体验"
    >
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Hero Section */}
          <section className="py-20 text-center">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              School - 学习中心
            </h1>
            <p className="text-xl text-gray-700 mb-4">AI 驱动的个性化学习体验</p>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12">
              基于您的认知画像和学习风格，为您量身定制最适合的学习路径，
              通过智能推荐和实时反馈，让学习变得更高效、更有趣。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg">
                开始学习之旅
              </button>
              <Link 
                href="/mirror"
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-colors"
              >
                先做认知测评
              </Link>
            </div>
          </section>

          {/* Features */}
          <section className="py-16">
            <h2 className="text-4xl font-bold text-center mb-16">学习中心核心功能</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="text-xl font-bold mb-4">智能路径规划</h3>
                <p className="text-gray-600 mb-6">
                  基于Mirror认知测评结果，AI为您制定个性化学习路径，
                  确保每一步都是最适合您认知特点的学习内容。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <span className="text-blue-500">✓</span>
                    认知特征分析
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <span className="text-blue-500">✓</span>
                    动态路径调整
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <span className="text-blue-500">✓</span>
                    目标导向学习
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-3xl">📚</span>
                </div>
                <h3 className="text-xl font-bold mb-4">个性化内容推荐</h3>
                <p className="text-gray-600 mb-6">
                  智能分析您的学习偏好和进度，推荐最适合的学习资源，
                  包括视频、文章、练习题和互动内容。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <span className="text-green-500">✓</span>
                    多媒体学习资源
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <span className="text-green-500">✓</span>
                    难度自适应调整
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <span className="text-green-500">✓</span>
                    兴趣导向推荐
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="text-xl font-bold mb-4">实时学习分析</h3>
                <p className="text-gray-600 mb-6">
                  追踪您的学习进度和效果，提供详细的学习报告，
                  帮助您了解学习状态并及时调整学习策略。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <span className="text-purple-500">✓</span>
                    学习进度可视化
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <span className="text-purple-500">✓</span>
                    效果数据分析
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <span className="text-purple-500">✓</span>
                    改进建议推送
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Learning Categories */}
          <section className="py-16">
            <h2 className="text-4xl font-bold text-center mb-16">热门学习领域</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "认知科学基础", icon: "🧠", courses: 24, students: "12K+" },
                { title: "批判性思维", icon: "🤔", courses: 18, students: "8.5K+" },
                { title: "创意思维训练", icon: "💡", courses: 15, students: "9.2K+" },
                { title: "数据科学入门", icon: "📊", courses: 32, students: "15K+" },
                { title: "心理学基础", icon: "🧭", courses: 21, students: "11K+" },
                { title: "人工智能概论", icon: "🤖", courses: 28, students: "18K+" }
              ].map((category, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md border border-white/50 hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-3xl">{category.icon}</div>
                    <div>
                      <h3 className="font-bold text-lg">{category.title}</h3>
                      <p className="text-gray-500 text-sm">{category.courses} 门课程 • {category.students} 学习者</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-600 font-medium text-sm">查看课程</span>
                    <span className="text-gray-400">→</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Learning Process */}
          <section className="py-16 bg-white/50 rounded-3xl">
            <div className="px-8">
              <h2 className="text-4xl font-bold text-center mb-16">您的学习流程</h2>
              
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  {
                    step: "01",
                    title: "认知测评",
                    description: "完成Mirror测评，了解您的学习风格",
                    color: "bg-blue-500"
                  },
                  {
                    step: "02",
                    title: "路径定制",
                    description: "AI根据测评结果制定个性化学习计划",
                    color: "bg-green-500"
                  },
                  {
                    step: "03",
                    title: "智能学习",
                    description: "跟随推荐内容，享受个性化学习体验",
                    color: "bg-purple-500"
                  },
                  {
                    step: "04",
                    title: "持续优化",
                    description: "根据学习数据不断调整和改进",
                    color: "bg-orange-500"
                  }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4`}>
                      {item.step}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Success Stories */}
          <section className="py-16">
            <h2 className="text-4xl font-bold text-center mb-16">学习者成功故事</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "张小明",
                  role: "大学生",
                  story: "通过School的个性化学习路径，我的学习效率提高了70%，现在能够更好地理解复杂的概念。",
                  improvement: "学习效率 +70%"
                },
                {
                  name: "李女士",
                  role: "职场人士",
                  story: "School帮助我在工作之余高效学习新技能，成功转型到数据分析领域。",
                  improvement: "成功转型"
                },
                {
                  name: "王教授",
                  role: "教育工作者",
                  story: "我用School学习最新的教学方法，现在能够更好地帮助我的学生们学习。",
                  improvement: "教学质量提升"
                }
              ].map((story, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-white/50">
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-3">
                      <span className="text-xl">👤</span>
                    </div>
                    <h3 className="font-bold">{story.name}</h3>
                    <p className="text-sm text-gray-500">{story.role}</p>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">"{story.story}"</p>
                  <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium inline-block">
                    {story.improvement}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 text-center bg-gradient-to-r from-blue-100 to-indigo-100 rounded-3xl">
            <h2 className="text-3xl font-bold mb-6">开始您的个性化学习之旅</h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              基于科学的认知测评，AI为您打造专属学习体验。
              今天就开始，发现更高效的学习方式。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                免费开始学习
              </button>
              <Link 
                href="/mirror"
                className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
              >
                先完成认知测评
              </Link>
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

