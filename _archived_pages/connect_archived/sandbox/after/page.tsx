"use client";

import Link from "next/link";

export default function PostWithdrawalPresencePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-14 space-y-10">
      <header className="space-y-2">
        <div className="text-xs opacity-60">Post-Withdrawal Presence</div>
        <h1 className="text-2xl font-semibold tracking-tight">退场后的存在</h1>
        <p className="text-sm opacity-70">
          当你已经稳定能做出可逆决策时，系统会逐步变得“安静”。它不再指导你，只留下一个问题。
        </p>
      </header>

      <section className="rounded-3xl border border-white/10 bg-black/30 p-8 space-y-4">
        <div className="text-xs font-semibold opacity-80">The First Question</div>
        <div className="text-lg leading-relaxed">
          当你的判断遇见现实——发生了什么？你愿意为下一次决策，改变哪一个最小动作？
        </div>
        <div className="text-sm opacity-70">
          （不需要完美答案。只要一句 Reality Sentence。）
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="text-xs font-semibold opacity-80">The Last Line</div>
        <div className="mt-2 text-lg leading-relaxed">
          命运可能就在我们的决策之中。
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/connect/sandbox/advisor"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
        >
          Advisor →
        </Link>
        <Link
          href="/connect/sandbox/semester"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
        >
          Semester →
        </Link>
        <Link
          href="/sandbox/homework"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
        >
          Homework →
        </Link>
      </div>
    </main>
  );
}

