import { Suspense } from 'react'
import { cookies } from 'next/headers'
import type { Lang } from '@/lib/lang/clientLang'

const content = {
  zh: {
    meta: {
      title: 'Governance - GENSIYO',
      description: '面向认知经济的决策治理'
    },
    hero: {
      title: 'Governance',
      subtitle: '面向认知经济的决策治理',
      statement1: '文明并非因为价值消失而崩溃。',
      statement2: '文明崩溃，是因为不可逆的决策在缺乏克制、修复与责任的情况下被做出。',
      purpose: 'GENSIYO 正是为防止这一点而存在。'
    },
    sections: [
      { id: 'why', title: '为什么需要治理', content: '人才广泛分布。稀缺的是让人才足够久地存活并产生价值的条件。' },
      { id: 'what', title: 'GENSIYO 是什么', content: 'GENSIYO 是一套结构性框架，用于治理具有不可逆后果的决策。' },
      { id: 'principles', title: '核心原则', content: '决策决定命运。治理不是控制人，而是约束决策发生的方式。' },
      { id: 'structure', title: '四层治理结构', content: 'GENSIYO 通过四个层级稳定系统。缺一不可。' }
    ]
  }
} as const

function LoadingSpinner() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="text-6xl text-purple-400">⟳</div>
    </div>
  )
}

async function GovernanceContent() {
  const cookieStore = await cookies(); const langVal = cookieStore.get('lang')?.value; const lang = (langVal === 'en' || langVal === 'de' || langVal === 'zh') ? langVal : 'zh'
  const t = content[lang as keyof typeof content] || content.zh

  return (
    <div className="relative">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="text-6xl mb-8">⚖️</div>
            <h1 className="text-4xl md:text-5xl font-light">{t.hero.title}</h1>
            <p className="text-2xl opacity-90">{t.hero.subtitle}</p>
            
            <div className="pt-8 space-y-4">
              <p className="text-lg opacity-90">{t.hero.statement1}</p>
              <p className="text-xl font-medium text-red-300">{t.hero.statement2}</p>
              <p className="text-lg text-amber-400">{t.hero.purpose}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-16">
          {t.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-3xl font-light mb-6 border-b border-gray-700 pb-4">
                {section.title}
              </h2>
              <p className="text-lg opacity-90 leading-relaxed">{section.content}</p>
            </section>
          ))}

          <section className="pt-16">
            <div className="text-center space-y-6">
              <p className="text-2xl font-light text-amber-300">
                当价值发生冲突时，系统是否能够避免摧毁人和未来？
              </p>
              <p className="text-xl text-purple-300">GENSIYO 正是为这一刻而存在。</p>
              <p className="text-lg text-green-300">这不是意识形态。这是防护机制。</p>
              
              <div className="pt-8 flex justify-center gap-6 text-5xl">
                <span>○</span>
                <span>⟳</span>
                <span>●</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default async function GovernancePage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <GovernanceContent />
    </Suspense>
  )
}

export async function generateMetadata() {
  const cookieStore = await cookies(); const langVal = cookieStore.get('lang')?.value; const lang = (langVal === 'en' || langVal === 'de' || langVal === 'zh') ? langVal : 'zh'
  const t = content[lang as keyof typeof content] || content.zh
  
  return {
    title: t.meta.title,
    description: t.meta.description,
  }
}

