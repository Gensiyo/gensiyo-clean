"use client";

import Link from "next/link";

export default function WorkshopPage() {
  const handleContact = () => {
    window.location.href = "mailto:info@gensiyo.com";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light mb-4">Workshop (3小时)</h1>
          <p className="text-xl text-slate-400">
            制度化质疑训练单元
          </p>
        </div>

        <div className="space-y-8">
          
          <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-8">
            <h2 className="text-2xl font-light mb-4">这不是文化活动</h2>
            <p className="text-slate-300 mb-2">
              它不是让大家更团结。它是决策系统维护。
            </p>
            <p className="text-slate-300">
              输出：共同语言、质疑路径、团队基线
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-light mb-4">适用对象</h2>
            <ul className="space-y-2 text-slate-300">
              <li>董事会 / 创始人</li>
              <li>管理层 / 战略负责人</li>
              <li>治理与风控负责人</li>
              <li>高风险决策团队</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-8">
            <h2 className="text-2xl font-light mb-4">交付物</h2>
            
            <div className="space-y-4 text-slate-300">
              <div>
                <h3 className="font-medium mb-2">1. 质疑路径</h3>
                <ul className="ml-4 space-y-1 text-sm">
                  <li>匿名质疑阶段</li>
                  <li>结构化异议角色</li>
                  <li>决策可追溯</li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium mb-2">2. OCE 基线</h3>
                <ul className="ml-4 space-y-1 text-sm">
                  <li>团队 CSI / II / DFL</li>
                  <li>预警阈值</li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium mb-2">3. 不可逆防护</h3>
                <ul className="ml-4 space-y-1 text-sm">
                  <li>Exit 条件</li>
                  <li>止损阈值</li>
                  <li>Pre-mortem 模板</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-500/30 bg-purple-500/5 p-8">
            <h2 className="text-2xl font-light mb-4">3小时结构</h2>
            <div className="space-y-3 text-slate-300 text-sm">
              <div>0:00-0:20 为什么共识必然失败</div>
              <div>0:20-1:10 搭建质疑路径</div>
              <div>1:10-1:40 运行 OCE Quick Scan</div>
              <div>1:40-2:30 套用到真实决策</div>
              <div>2:30-3:00 落地计划</div>
            </div>
          </div>

          <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-8">
            <h2 className="text-2xl font-light mb-4">成功标准</h2>
            <ul className="space-y-2 text-slate-300">
              <li>可以说我们可能错了</li>
              <li>坏消息能快速上达</li>
              <li>至少 2 个 Plan B</li>
              <li>有退出机制</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6">
            <div className="text-center">
              <div className="text-sm text-slate-400 mb-2">联系方式</div>
              <div className="text-lg text-white font-medium">info@gensiyo.com</div>
            </div>
          </div>

          <div className="flex gap-4">
            <Link
              href="/for-organizations/quick-scan"
              className="flex-1 py-3 text-center rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors"
            >
              Quick Scan
            </Link>
            <button
              onClick={handleContact}
              className="flex-1 py-3 text-center rounded-xl bg-violet-500 hover:bg-violet-600 text-white font-medium transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
