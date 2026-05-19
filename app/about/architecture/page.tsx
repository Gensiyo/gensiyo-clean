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
      { 
        id: 'why', 
        title: '为什么需要治理', 
        content: '人才广泛分布。稀缺的是让人才足够久地存活并产生价值的条件。世界在浪费认知资本——不是因为人"不够好"，而是因为许多人被放置在环境中，把最好的能力消耗在看不见的生存劳动、持续的合法性证明、结构天花板的导航、身份焦虑与归属不确定、代际压力与风险管理上。' 
      },
      { 
        id: 'what', 
        title: 'GENSIYO 是什么', 
        content: 'GENSIYO 是一套结构性框架，用于治理具有不可逆后果的决策。它适用于任何存在权力、不对称、以及人的生命、尊严或未来受到影响的地方。不因国家、制度、文化或动机而改变。' 
      },
      { 
        id: 'principles', 
        title: '核心原则', 
        content: '决策决定命运——不是动机，不是身份，也不是意识形态。治理不是控制人，而是约束决策发生的方式。' 
      },
      { 
        id: 'structure', 
        title: '四层治理结构', 
        content: 'GENSIYO 通过四个层级稳定系统。缺一不可：心理现实（人并非始终理性）、伦理绑定（善意无法防止伤害）、方法约束（并非所有决策都是等价的）、系统设计（不要依赖英雄，构建护栏）。' 
      },
      { 
        id: 'meaning', 
        title: '最终意义', 
        content: '当价值发生冲突时，系统是否能够避免摧毁人和未来？GENSIYO 正是为这一刻而存在。这不是意识形态，这是防护机制。' 
      }
    ]
  },
  en: {
    meta: {
      title: 'Governance - GENSIYO',
      description: 'Decision governance for the cognitive economy'
    },
    hero: {
      title: 'Governance',
      subtitle: 'Decision Governance for the Cognitive Economy',
      statement1: 'Civilizations do not collapse because values disappear.',
      statement2: 'Civilizations collapse because irreversible decisions are made without restraint, repair, or accountability.',
      purpose: 'GENSIYO exists to prevent this.'
    },
    sections: [
      { 
        id: 'why', 
        title: 'Why Governance', 
        content: 'Talent is widely distributed. What is scarce are the conditions that allow talent to survive long enough to produce value. The world is wasting cognitive capital—not because people are "not good enough," but because many are placed in environments where their best abilities are consumed by invisible survival labor, continuous legitimacy proof, navigating structural ceilings, identity anxiety and belonging uncertainty, and generational pressure and risk management.' 
      },
      { 
        id: 'what', 
        title: 'What is GENSIYO', 
        content: 'GENSIYO is a structural framework for governing decisions with irreversible consequences. It applies wherever power exists, asymmetry exists, and human life, dignity, or future is affected. Independent of nation, system, culture, or motivation.' 
      },
      { 
        id: 'principles', 
        title: 'Core Principles', 
        content: 'Decisions determine fate—not motives, not identity, not ideology. Governance is not about controlling people, but constraining how decisions are made.' 
      },
      { 
        id: 'structure', 
        title: 'Four-Layer Governance Structure', 
        content: 'GENSIYO stabilizes systems through four layers. None can be skipped: Psychological Reality (humans are not always rational), Ethical Binding (good intentions cannot prevent harm), Method Constraints (not all decisions are equivalent), System Design (don\'t rely on heroes, build guardrails).' 
      },
      { 
        id: 'meaning', 
        title: 'Final Meaning', 
        content: 'When values conflict, can the system avoid destroying people and the future? GENSIYO exists for this moment. This is not ideology. This is a protective mechanism.' 
      }
    ]
  },
  de: {
    meta: {
      title: 'Governance - GENSIYO',
      description: 'Entscheidungs-Governance für die kognitive Ökonomie'
    },
    hero: {
      title: 'Governance',
      subtitle: 'Entscheidungs-Governance für die Kognitive Ökonomie',
      statement1: 'Zivilisationen kollabieren nicht, weil Werte verschwinden.',
      statement2: 'Zivilisationen kollabieren, weil irreversible Entscheidungen ohne Zurückhaltung, Reparatur oder Verantwortlichkeit getroffen werden.',
      purpose: 'GENSIYO existiert, um dies zu verhindern.'
    },
    sections: [
      { 
        id: 'why', 
        title: 'Warum Governance', 
        content: 'Talent ist weit verbreitet. Was knapp ist, sind die Bedingungen, die es Talent ermöglichen, lange genug zu überleben, um Wert zu schaffen. Die Welt verschwendet kognitives Kapital—nicht weil Menschen "nicht gut genug" sind, sondern weil viele in Umgebungen platziert werden, in denen ihre besten Fähigkeiten durch unsichtbare Überlebensarbeit, kontinuierliche Legitimitätsbeweise, Navigation struktureller Decken, Identitätsangst und Zugehörigkeitsunsicherheit sowie generationalen Druck und Risikomanagement verbraucht werden.' 
      },
      { 
        id: 'what', 
        title: 'Was ist GENSIYO', 
        content: 'GENSIYO ist ein strukturelles Framework zur Steuerung von Entscheidungen mit irreversiblen Konsequenzen. Es gilt überall dort, wo Macht existiert, Asymmetrie existiert und menschliches Leben, Würde oder Zukunft betroffen ist. Unabhängig von Nation, System, Kultur oder Motivation.' 
      },
      { 
        id: 'principles', 
        title: 'Kernprinzipien', 
        content: 'Entscheidungen bestimmen das Schicksal—nicht Motive, nicht Identität, nicht Ideologie. Governance geht nicht darum, Menschen zu kontrollieren, sondern die Art und Weise zu beschränken, wie Entscheidungen getroffen werden.' 
      },
      { 
        id: 'structure', 
        title: 'Vier-Schichten-Governance-Struktur', 
        content: 'GENSIYO stabilisiert Systeme durch vier Schichten. Keine kann übersprungen werden: Psychologische Realität (Menschen sind nicht immer rational), Ethische Bindung (gute Absichten können Schaden nicht verhindern), Methodenbeschränkungen (nicht alle Entscheidungen sind gleichwertig), Systemdesign (verlassen Sie sich nicht auf Helden, bauen Sie Leitplanken).' 
      },
      { 
        id: 'meaning', 
        title: 'Letzte Bedeutung', 
        content: 'Wenn Werte in Konflikt geraten, kann das System vermeiden, Menschen und die Zukunft zu zerstören? GENSIYO existiert für diesen Moment. Dies ist keine Ideologie. Dies ist ein Schutzmechanismus.' 
      }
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

