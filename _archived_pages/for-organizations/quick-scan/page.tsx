"use client";

import { useState } from "react";
import Link from "next/link";

const questions = {
  csi: [
    {
      id: "q1",
      text: "当出现坏消息时：",
      options: [
        { value: "A", text: "倾向隐瞒或延迟上报" },
        { value: "B", text: "个别人敢说，但气氛紧张" },
        { value: "C", text: "大部分情况下可快速上达" },
        { value: "D", text: "坏消息被视为系统信号，鼓励公开" },
      ],
    },
    {
      id: "q2",
      text: "在重大决策会议中：",
      options: [
        { value: "A", text: "几乎无人公开质疑" },
        { value: "B", text: "偶有异议，但容易被压制" },
        { value: "C", text: "结构性讨论存在" },
        { value: "D", text: "质疑是制度化角色的一部分" },
      ],
    },
    {
      id: "q3",
      text: "面对连续失败时：",
      options: [
        { value: "A", text: "迅速寻找责任人" },
        { value: "B", text: "情绪明显影响判断" },
        { value: "C", text: "能复盘但偏事件层" },
        { value: "D", text: "稳定结构复盘，调整系统" },
      ],
    },
  ],
  ii: [
    {
      id: "q4",
      text: "KPI 下滑时，常见反应是：",
      options: [
        { value: "A", text: "销售不够努力" },
        { value: "B", text: "增加短期刺激措施" },
        { value: "C", text: "讨论市场与结构因素" },
        { value: "D", text: "系统分析商业模型与长期影响" },
      ],
    },
    {
      id: "q5",
      text: "过去 6 个月：",
      options: [
        { value: "A", text: "几乎没有结构性复盘" },
        { value: "B", text: "复盘但偏表面" },
        { value: "C", text: "能识别部分模式" },
        { value: "D", text: "持续监测趋势与结构变化" },
      ],
    },
    {
      id: "q6",
      text: "战略决策时：",
      options: [
        { value: "A", text: "高度依赖情绪与叙事" },
        { value: "B", text: "部分参考数据" },
        { value: "C", text: "结构分析与风险枚举" },
        { value: "D", text: "强制性长期成本评估" },
      ],
    },
  ],
  dfl: [
    {
      id: "q7",
      text: "当前重大决策：",
      options: [
        { value: "A", text: "别无选择" },
        { value: "B", text: "选择有限且高风险" },
        { value: "C", text: "存在 2–3 备选路径" },
        { value: "D", text: "多路径 + 可回撤机制" },
      ],
    },
    {
      id: "q8",
      text: "过去一年：",
      options: [
        { value: "A", text: "战略方向单一化" },
        { value: "B", text: "调整成本显著上升" },
        { value: "C", text: "保留一定调头空间" },
        { value: "D", text: "持续增加战略可选项" },
      ],
    },
    {
      id: "q9",
      text: "组织文化中常听到：",
      options: [
        { value: "A", text: "现在必须赌一把" },
        { value: "B", text: "我们已经投入太多了" },
        { value: "C", text: "还有其他可能吗？" },
        { value: "D", text: "让我们枚举所有选项" },
      ],
    },
  ],
};

export default function QuickScanPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const calculateResult = () => {
    const csiAnswers = ["q1", "q2", "q3"].map(q => answers[q]);
    const iiAnswers = ["q4", "q5", "q6"].map(q => answers[q]);
    const dflAnswers = ["q7", "q8", "q9"].map(q => answers[q]);

    const getLevel = (arr: string[]) => {
      const aCount = arr.filter(a => a === "A").length;
      const bCount = arr.filter(a => a === "B").length;
      const cCount = arr.filter(a => a === "C").length;
      const dCount = arr.filter(a => a === "D").length;

      if (aCount >= 2) return { level: "内核失稳风险", color: "text-red-400", icon: "⚠️" };
      if (bCount >= 2) return { level: "波动期", color: "text-amber-400", icon: "⚠" };
      if (cCount >= 2) return { level: "基本稳定", color: "text-green-400", icon: "✓" };
      if (dCount >= 2) return { level: "高稳定", color: "text-cyan-400", icon: "✓✓" };
      return { level: "波动期", color: "text-amber-400", icon: "⚠" };
    };

    return {
      csi: getLevel(csiAnswers),
      ii: getLevel(iiAnswers),
      dfl: getLevel(dflAnswers),
    };
  };

  const result = calculateResult();
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = 9;
  const allAnswered = answeredCount === totalQuestions;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 pb-20">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🧠</div>
          <h1 className="text-4xl font-light mb-2">OCE™ Quick Scan</h1>
          <p className="text-xl text-slate-400 mb-6">组织认知经济健康检查</p>
          
          {!showResult && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <span className="text-sm text-slate-400">进度:</span>
              <span className={`text-lg font-medium ${allAnswered ? 'text-green-400' : 'text-cyan-400'}`}>
                {answeredCount}/{totalQuestions}
              </span>
              {allAnswered && <span className="text-green-400">✓</span>}
            </div>
          )}
        </div>

        {!showResult ? (
          <div className="space-y-12">
            
            {/* CSI Section */}
            <div>
              <div className="mb-6 p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-cyan-500/30">
                <h2 className="text-2xl font-light mb-2">🧠 I. CSI (Core Stability Index)</h2>
                <p className="text-slate-400">衡量：压力下是否失稳</p>
              </div>
              
              {questions.csi.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                return (
                  <div key={q.id} className={`mb-8 rounded-2xl border-2 p-6 transition-all ${
                    isAnswered 
                      ? 'border-cyan-500/50 bg-cyan-500/10' 
                      : 'border-white/10 bg-white/5'
                  }`}>
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg flex-1">
                        <span className="text-cyan-400 font-medium">{idx + 1}.</span> {q.text}
                      </h3>
                      {isAnswered && <span className="text-2xl text-green-400 ml-2">✓</span>}
                    </div>
                    <div className="space-y-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handleAnswer(q.id, opt.value)}
                          className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                            answers[q.id] === opt.value
                              ? "border-cyan-500 bg-cyan-500/20 text-white scale-105 shadow-lg shadow-cyan-500/20"
                              : "border-slate-600 bg-slate-800/50 text-slate-300 hover:border-slate-500"
                          }`}
                        >
                          {answers[q.id] === opt.value && <span className="mr-2">✓</span>}
                          <strong>{opt.value})</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* II Section */}
            <div>
              <div className="mb-6 p-6 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30">
                <h2 className="text-2xl font-light mb-2">🔍 II. II (Insight Index)</h2>
                <p className="text-slate-400">衡量：是否能看见结构</p>
              </div>
              
              {questions.ii.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                return (
                  <div key={q.id} className={`mb-8 rounded-2xl border-2 p-6 transition-all ${
                    isAnswered 
                      ? 'border-purple-500/50 bg-purple-500/10' 
                      : 'border-white/10 bg-white/5'
                  }`}>
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg flex-1">
                        <span className="text-purple-400 font-medium">{idx + 4}.</span> {q.text}
                      </h3>
                      {isAnswered && <span className="text-2xl text-green-400 ml-2">✓</span>}
                    </div>
                    <div className="space-y-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handleAnswer(q.id, opt.value)}
                          className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                            answers[q.id] === opt.value
                              ? "border-purple-500 bg-purple-500/20 text-white scale-105 shadow-lg shadow-purple-500/20"
                              : "border-slate-600 bg-slate-800/50 text-slate-300 hover:border-slate-500"
                          }`}
                        >
                          {answers[q.id] === opt.value && <span className="mr-2">✓</span>}
                          <strong>{opt.value})</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* DFL Section */}
            <div>
              <div className="mb-6 p-6 rounded-2xl bg-gradient-to-r from-violet-500/10 to-blue-500/10 border border-violet-500/30">
                <h2 className="text-2xl font-light mb-2">🧭 III. DFL (Decision Freedom Level)</h2>
                <p className="text-slate-400">衡量：战略选择空间</p>
              </div>
              
              {questions.dfl.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                return (
                  <div key={q.id} className={`mb-8 rounded-2xl border-2 p-6 transition-all ${
                    isAnswered 
                      ? 'border-violet-500/50 bg-violet-500/10' 
                      : 'border-white/10 bg-white/5'
                  }`}>
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg flex-1">
                        <span className="text-violet-400 font-medium">{idx + 7}.</span> {q.text}
                      </h3>
                      {isAnswered && <span className="text-2xl text-green-400 ml-2">✓</span>}
                    </div>
                    <div className="space-y-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handleAnswer(q.id, opt.value)}
                          className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                            answers[q.id] === opt.value
                              ? "border-violet-500 bg-violet-500/20 text-white scale-105 shadow-lg shadow-violet-500/20"
                              : "border-slate-600 bg-slate-800/50 text-slate-300 hover:border-slate-500"
                          }`}
                        >
                          {answers[q.id] === opt.value && <span className="mr-2">✓</span>}
                          <strong>{opt.value})</strong> {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setShowResult(true)}
              disabled={!allAnswered}
              className={`w-full py-5 rounded-xl text-white text-lg font-medium transition-all ${
                allAnswered
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 shadow-lg shadow-purple-500/30 cursor-pointer"
                  : "bg-slate-700 cursor-not-allowed opacity-50"
              }`}
            >
              {allAnswered ? "查看评估结果" : `请完成所有问题 (${answeredCount}/${totalQuestions})`}
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="rounded-2xl border-2 border-cyan-500/50 bg-gradient-to-br from-cyan-950/20 to-blue-950/20 p-12 text-center">
              <h2 className="text-3xl font-light mb-8">OCE™ 评估结果</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="rounded-xl bg-white/5 p-6">
                  <div className="text-sm text-slate-400 mb-2">CSI</div>
                  <div className={`text-4xl mb-2 ${result.csi.color}`}>
                    {result.csi.icon}
                  </div>
                  <div className={`text-xl font-medium ${result.csi.color}`}>
                    {result.csi.level}
                  </div>
                </div>

                <div className="rounded-xl bg-white/5 p-6">
                  <div className="text-sm text-slate-400 mb-2">II</div>
                  <div className={`text-4xl mb-2 ${result.ii.color}`}>
                    {result.ii.icon}
                  </div>
                  <div className={`text-xl font-medium ${result.ii.color}`}>
                    {result.ii.level}
                  </div>
                </div>

                <div className="rounded-xl bg-white/5 p-6">
                  <div className="text-sm text-slate-400 mb-2">DFL</div>
                  <div className={`text-4xl mb-2 ${result.dfl.color}`}>
                    {result.dfl.icon}
                  </div>
                  <div className={`text-xl font-medium ${result.dfl.color}`}>
                    {result.dfl.level}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-light mb-4">系统提示</h3>
              <p className="text-slate-300 mb-6">
                当前组织风险不在执行能力，而在认知结构。
              </p>
              <h4 className="font-medium mb-3">建议：</h4>
              <ul className="space-y-2 text-slate-300">
                <li>建立 Red Team 机制</li>
                <li>引入结构性复盘</li>
                <li>枚举战略退出路径</li>
              </ul>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowResult(false);
                  setAnswers({});
                }}
                className="flex-1 py-3 rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors"
              >
                重新评估
              </button>
              <Link
                href="/for-organizations/workshop"
                className="flex-1 py-3 text-center rounded-xl bg-violet-500 hover:bg-violet-600 text-white font-medium transition-colors"
              >
                预约 Workshop
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
