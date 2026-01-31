import Head from "next/head";
import { useTranslation } from "react-i18next";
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

// 示例用户数据
const userData = {
  name: "张三",
  email: "zhangsan@example.com",
  joinDate: "2024-01-15",
  avatar: "/avatars/default.jpg",
  bio: "认知科学爱好者，专注于决策优化和系统思维提升",
  location: "上海, 中国",
  
  // 成长指标
  metrics: {
    mirrorTests: 28,
    learnCourses: 12,
    connectContributions: 156,
    cognitiveIndex: 847
  },
  
  // 徽章成就
  badges: [
    { name: "认知探索者", icon: "🧠", description: "完成首次 Mirror 测评" },
    { name: "学习达人", icon: "📚", description: "完成 10 门课程" },
    { name: "社区贡献者", icon: "🤝", description: "发布 50+ 有价值内容" },
    { name: "创新思维", icon: "💡", description: "实验室创新评分 Top 10%" }
  ]
};

// Mirror 历史数据
const mirrorHistory = [
  { date: "2024-01-15", type: "Alpha", score: 72, dimensions: { logic: 68, verbal: 75, pattern: 70, reflection: 73, risk: 74 } },
  { date: "2024-02-01", type: "Beta", score: 78, dimensions: { logic: 74, verbal: 78, pattern: 76, reflection: 80, risk: 77 } },
  { date: "2024-02-15", type: "Pro", score: 83, dimensions: { logic: 80, verbal: 82, pattern: 85, reflection: 85, risk: 83 } },
  { date: "2024-03-01", type: "Alpha", score: 85, dimensions: { logic: 83, verbal: 85, pattern: 87, reflection: 88, risk: 82 } }
];

// 最近活动
const recentActivities = [
  { type: "mirror", action: "完成 Mirror Pro 测评", time: "2小时前", score: 85 },
  { type: "learn", action: "完成「系统思维进阶」课程", time: "1天前", progress: 100 },
  { type: "community", action: "在社区发布认知偏好分析", time: "2天前", likes: 24 },
  { type: "experiment", action: "启动「决策效率优化」实验", time: "3天前", participants: 1 },
  { type: "market", action: "购买「批判性思维工具包」", time: "5天前", rating: 4.8 }
];

export default function Profile() {
  const { t } = useTranslation(["profile", "common", "footer"]);
  const router = useRouter();
  
  const currentLocale = router.locale || 'en';
  const currentPath = router.asPath || '/profile';
  const availableLocales = router.locales || AVAILABLE_LOCALES;

  const [activeTab, setActiveTab] = useState("overview");

  return (
    <>
      <Head>
        <title>{`个人主页 • ${String(t("common:site.title"))}`}</title>
        <meta name="description" content="个人认知成长仪表盘 - 查看您在 Mirror、Learn、Connect 中的成长轨迹和成就" />
      </Head>
        
      <section className="min-h-screen bg-gray-50">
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

          {/* 个人信息头部 */}
          <section className="py-8">
            <div className="bg-white rounded-3xl p-8 shadow-sm border">
              <div className="flex flex-col md:flex-row items-start gap-6">
                {/* 头像和基本信息 */}
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                    {userData.name.charAt(0)}
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold mb-2">{userData.name}</h1>
                    <p className="text-gray-600 mb-1">{userData.email}</p>
                    <p className="text-sm text-gray-500">{userData.location} • 加入于 {userData.joinDate}</p>
                    <p className="text-gray-700 mt-2 max-w-md">{userData.bio}</p>
                  </div>
                </div>

                {/* 快速统计 */}
                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 ml-auto">
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="text-2xl font-bold text-blue-600">{userData.metrics.mirrorTests}</div>
                    <div className="text-sm text-gray-600">Mirror 测评</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-xl">
                    <div className="text-2xl font-bold text-green-600">{userData.metrics.learnCourses}</div>
                    <div className="text-sm text-gray-600">Learn 课程</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-xl">
                    <div className="text-2xl font-bold text-purple-600">{userData.metrics.connectContributions}</div>
                    <div className="text-sm text-gray-600">Connect 贡献</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-xl">
                    <div className="text-2xl font-bold text-orange-600">{userData.metrics.cognitiveIndex}</div>
                    <div className="text-sm text-gray-600">认知指数</div>
                  </div>
                </div>
              </div>

              {/* 成就徽章 */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">成就徽章</h3>
                <div className="flex flex-wrap gap-4">
                  {userData.badges.map((badge, index) => (
                    <div key={index} className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2">
                      <span className="text-2xl">{badge.icon}</span>
                      <div>
                        <div className="font-medium text-sm">{badge.name}</div>
                        <div className="text-xs text-gray-600">{badge.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 标签导航 */}
          <section className="py-8">
            <div className="flex justify-center mb-8">
              <div className="bg-white rounded-2xl p-2 flex gap-2 shadow-sm border">
                {[
                  { key: "overview", label: "总览" },
                  { key: "mirror", label: "Mirror 历史" },
                  { key: "learn", label: "Learn 进度" },
                  { key: "connect", label: "Connect 活动" },
                  { key: "assets", label: "认知资产" }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-6 py-3 rounded-xl font-medium transition-colors ${
                      activeTab === tab.key
                        ? 'bg-blue-500 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 总览标签 */}
            {activeTab === "overview" && (
              <div className="grid lg:grid-cols-3 gap-8">
                {/* 最近活动 */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-2xl p-6 shadow-sm border">
                    <h3 className="text-xl font-semibold mb-6">最近活动</h3>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            activity.type === 'mirror' ? 'bg-blue-100 text-blue-600' :
                            activity.type === 'learn' ? 'bg-green-100 text-green-600' :
                            activity.type === 'community' ? 'bg-purple-100 text-purple-600' :
                            activity.type === 'experiment' ? 'bg-orange-100 text-orange-600' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            {activity.type === 'mirror' && '🧠'}
                            {activity.type === 'learn' && '📚'}
                            {activity.type === 'community' && '💬'}
                            {activity.type === 'experiment' && '🔬'}
                            {activity.type === 'market' && '🛒'}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium">{activity.action}</div>
                            <div className="text-sm text-gray-500">{activity.time}</div>
                          </div>
                          {activity.score && (
                            <div className="text-right">
                              <div className="text-lg font-bold text-blue-600">{activity.score}</div>
                              <div className="text-xs text-gray-500">分数</div>
                            </div>
                          )}
                          {activity.progress && (
                            <div className="text-right">
                              <div className="text-lg font-bold text-green-600">{activity.progress}%</div>
                              <div className="text-xs text-gray-500">完成</div>
                            </div>
                          )}
                          {activity.likes && (
                            <div className="text-right">
                              <div className="text-lg font-bold text-purple-600">{activity.likes}</div>
                              <div className="text-xs text-gray-500">点赞</div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 认知成长趋势 */}
                <div>
                  <div className="bg-white rounded-2xl p-6 shadow-sm border">
                    <h3 className="text-xl font-semibold mb-6">认知成长趋势</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>逻辑分析</span>
                          <span>83/100</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: '83%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>语言理解</span>
                          <span>85/100</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>模式识别</span>
                          <span>87/100</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>反思能力</span>
                          <span>88/100</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-orange-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>风险取向</span>
                          <span>82/100</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-red-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                      <div className="text-sm font-medium text-blue-800 mb-1">本月进步</div>
                      <div className="text-2xl font-bold text-blue-600">+12%</div>
                      <div className="text-xs text-blue-600">相比上月整体提升</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Mirror 历史标签 */}
            {activeTab === "mirror" && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border">
                <h3 className="text-xl font-semibold mb-6">Mirror 测评历史</h3>
                <div className="space-y-6">
                  {mirrorHistory.map((test, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-lg font-semibold">Mirror {test.type}</span>
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm">
                              综合得分: {test.score}
                            </span>
                          </div>
                          <div className="text-sm text-gray-500">{test.date}</div>
                        </div>
                        <button className="text-blue-600 hover:text-blue-700 text-sm">查看详细报告</button>
                      </div>
                      
                      <div className="grid grid-cols-5 gap-4">
                        {Object.entries(test.dimensions).map(([dimension, score]) => (
                          <div key={dimension} className="text-center">
                            <div className="text-sm text-gray-600 mb-1">
                              {dimension === 'logic' ? '逻辑' :
                               dimension === 'verbal' ? '语言' :
                               dimension === 'pattern' ? '模式' :
                               dimension === 'reflection' ? '反思' : '风险'}
                            </div>
                            <div className="text-lg font-bold">{score}</div>
                            <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                              <div 
                                className="bg-blue-500 h-1 rounded-full" 
                                style={{ width: `${score}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 其他标签内容可以类似地实现 */}
            {activeTab !== "overview" && activeTab !== "mirror" && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border text-center">
                <h3 className="text-xl font-semibold mb-4">{
                  activeTab === "learn" ? "Learn 进度" :
                  activeTab === "connect" ? "Connect 活动" :
                  "认知资产"
                }</h3>
                <p className="text-gray-600">此功能正在开发中，敬请期待...</p>
              </div>
            )}
          </section>
        </div>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP(["profile"]);
