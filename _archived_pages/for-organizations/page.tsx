import Link from "next/link";

export default function ForOrganizationsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-light mb-4">
            For Organizations
          </h1>
          <p className="text-xl text-slate-400">
            Institutional Early Warning System
          </p>
        </div>

        {/* Quick Access Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <Link
            href="/for-organizations/quick-scan"
            className="group rounded-2xl border-2 border-cyan-500/50 bg-gradient-to-br from-cyan-950/30 to-blue-950/30 p-8 hover:border-cyan-400 transition-all"
          >
            <div className="text-4xl mb-4">🧠</div>
            <h2 className="text-2xl font-light mb-3 text-white">OCE™ Quick Scan</h2>
            <p className="text-slate-300 mb-4">
              9个问题快速诊断组织认知健康：CSI, II, DFL
            </p>
            <div className="text-cyan-400 group-hover:text-cyan-300">
              开始扫描 →
            </div>
          </Link>

          <Link
            href="/for-organizations/workshop"
            className="group rounded-2xl border-2 border-violet-500/50 bg-gradient-to-br from-violet-950/30 to-purple-950/30 p-8 hover:border-violet-400 transition-all"
          >
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-2xl font-light mb-3 text-white">Workshop (3小时)</h2>
            <p className="text-slate-300 mb-4">
              制度化质疑训练：搭建质疑路径，防止不可逆决策失误
            </p>
            <div className="text-violet-400 group-hover:text-violet-300">
              了解详情 →
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-light mb-4">What We Offer</h2>
            <ul className="space-y-3 text-slate-300">
              <li>• Organizational Cockpit</li>
              <li>• IRM Modules 05-08 (Phase 2)</li>
              <li>• Structural Stability Detection</li>
              <li>• System Reversibility Analysis</li>
              <li>• Reality Coherence Tracking</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-light mb-4">Coming Soon</h2>
            <p className="text-slate-300 mb-4">
              Organizational features are currently in Phase 2 development.
            </p>
            <p className="text-slate-400 text-sm">
              Contact us for early access and custom implementations.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/anmelden"
            className="inline-block px-8 py-4 rounded-xl bg-violet-500 hover:bg-violet-600 text-white font-medium transition-colors"
          >
            Create Organizational Account
          </Link>
        </div>
      </div>
    </div>
  );
}
