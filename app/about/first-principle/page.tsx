import { Suspense } from 'react'
import { cookies } from 'next/headers'
import type { Lang } from '@/lib/lang/clientLang'
import { Shield, AlertTriangle, Lock, Zap } from 'lucide-react'

const content = {
  zh: {
    meta: {
      title: 'GENSIYO 第一性原理 - GENSIYO',
      description: '当后果不可逆时，决策质量必须以"系统"方式被治理'
    },
    hero: {
      preTitle: 'GENSIYO 第一性原理',
      statement: 'GENSIYO 不是信念系统。',
      description: '它是一套面向不可逆后果的「理性工程化路径」。'
    },
    principle: {
      title: '第一性原理只有一句话：',
      statement: '当后果不可逆时，决策质量必须以"系统"方式被治理。',
      not: [
        '不是靠英雄主义。',
        '不是靠意识形态。',
        '不是靠自信与激情。'
      ]
    },
    problem: {
      title: '问题是什么',
      intro: '多数灾难并非因为人"不理性"。',
      subtitle: '而是因为：',
      reasons: [
        '压力加速决策',
        '道德叙事使怀疑失效',
        '注意力被劫持',
        '责任被抽象化',
        '可逆性被忽略'
      ],
      conclusion: '在这些条件下，聪明人也会做出毁灭性的选择。',
      approach: [
        '因此，GENSIYO 不是先优化结果。',
        '而是先保护边界。'
      ]
    },
    sequence: {
      title: '你不能跳过的顺序',
      subtitle: 'GENSIYO 是四层流程。',
      warning: '它不允许跳级。',
      flow: 'Learn → Mirror → Method → Governance',
      steps: [
        {
          name: 'Learn',
          title: '长期理性教育',
          description: '理解不可逆伤害、偏差机制与典型失败路径。',
          note: 'Learn 不授权行动。'
        },
        {
          name: 'Mirror',
          title: '状态镜像',
          description: '反映"决策条件/状态"，而不是评判人格与动机。',
          note: 'Mirror 的意义是：让 Method 不会被应用在不稳定的地基上。'
        },
        {
          name: 'Method',
          title: '不可逆决策框架',
          description: '专门处理不可逆后果的决策。',
          note: 'Method 不给建议，只提供约束结构。'
        },
        {
          name: 'Governance',
          title: '系统防护',
          description: '当个体责任不足以承担风险时，建立结构性护栏。',
          note: 'Governance 防止不可逆伤害在规模化系统中重复发生。'
        }
      ]
    },
    engineering: {
      title: '为什么这是工程，而不是哲学',
      intro: '在系统工程中：',
      principle: '当失败不可逆时，慢与约束往往优于速度与优化。',
      application: 'GENSIYO 将同样的原则应用到人类决策。',
      success: {
        title: '它的成功条件很克制，也很严格：',
        statement: '做完这个决定之后，你依然保留再次选择的能力。'
      }
    },
    rejects: {
      title: '这个原则拒绝什么',
      items: [
        '"只要动机良善就安全"',
        '"自信等于清醒"',
        '"速度代表能力"',
        '"以后可以修复"',
        '"流程可以证明正当性"'
      ],
      conclusion: 'GENSIYO 将这些视为"错误加速器"。'
    },
    promise: {
      title: '一个安静的承诺',
      lines: [
        'GENSIYO 不告诉你该相信什么。',
        '它帮助你避免摧毁那些无法修复的东西。'
      ]
    }
  },
  en: {
    meta: {
      title: 'GENSIYO First Principle - GENSIYO',
      description: 'When consequences are irreversible, decision quality must be governed systematically'
    },
    hero: {
      preTitle: 'GENSIYO First Principle',
      statement: 'GENSIYO is not a belief system.',
      description: 'It is an "engineered path to rationality" for irreversible consequences.'
    },
    principle: {
      title: 'The First Principle is one sentence:',
      statement: 'When consequences are irreversible, decision quality must be governed systematically.',
      not: [
        'Not through heroism.',
        'Not through ideology.',
        'Not through confidence and passion.'
      ]
    },
    problem: {
      title: 'What is the Problem',
      intro: 'Most disasters do not happen because people are "irrational".',
      subtitle: 'But because:',
      reasons: [
        'Pressure accelerates decisions',
        'Moral narratives disable doubt',
        'Attention is hijacked',
        'Responsibility is abstracted',
        'Reversibility is ignored'
      ],
      conclusion: 'Under these conditions, smart people make destructive choices.',
      approach: [
        'Therefore, GENSIYO does not optimize outcomes first.',
        'It protects boundaries first.'
      ]
    },
    sequence: {
      title: 'The Sequence You Cannot Skip',
      subtitle: 'GENSIYO is a four-layer process.',
      warning: 'It does not allow skipping.',
      flow: 'Learn → Mirror → Method → Governance',
      steps: [
        {
          name: 'Learn',
          title: 'Long-term rational education',
          description: 'Understand irreversible harm, bias mechanisms, and typical failure paths.',
          note: 'Learn does not authorize action.'
        },
        {
          name: 'Mirror',
          title: 'State mirroring',
          description: 'Reflects "decision conditions/states", not personality or motives.',
          note: 'Mirror\'s purpose: prevent Method from being applied on unstable foundations.'
        },
        {
          name: 'Method',
          title: 'Irreversible decision framework',
          description: 'Specifically handles decisions with irreversible consequences.',
          note: 'Method does not give advice, only provides constraint structures.'
        },
        {
          name: 'Governance',
          title: 'System safeguards',
          description: 'When individual responsibility cannot bear the risk, build structural guardrails.',
          note: 'Governance prevents irreversible harm from recurring in scaled systems.'
        }
      ]
    },
    engineering: {
      title: 'Why This is Engineering, Not Philosophy',
      intro: 'In systems engineering:',
      principle: 'When failure is irreversible, slowness and constraint often outperform speed and optimization.',
      application: 'GENSIYO applies the same principle to human decision-making.',
      success: {
        title: 'Its success condition is restrained and strict:',
        statement: 'After making this decision, you still retain the ability to choose again.'
      }
    },
    rejects: {
      title: 'What This Principle Rejects',
      items: [
        '"Good intentions make it safe"',
        '"Confidence equals clarity"',
        '"Speed indicates capability"',
        '"We can fix it later"',
        '"Process proves legitimacy"'
      ],
      conclusion: 'GENSIYO treats these as "error accelerators".'
    },
    promise: {
      title: 'A Quiet Promise',
      lines: [
        'GENSIYO does not tell you what to believe.',
        'It helps you avoid destroying what cannot be repaired.'
      ]
    }
  },
  de: {
    meta: {
      title: 'GENSIYO Erstes Prinzip - GENSIYO',
      description: 'Wenn Konsequenzen irreversibel sind, muss Entscheidungsqualität systematisch gesteuert werden'
    },
    hero: {
      preTitle: 'GENSIYO Erstes Prinzip',
      statement: 'GENSIYO ist kein Glaubenssystem.',
      description: 'Es ist ein "technischer Pfad zur Rationalität" für irreversible Konsequenzen.'
    },
    principle: {
      title: 'Das Erste Prinzip ist ein Satz:',
      statement: 'Wenn Konsequenzen irreversibel sind, muss Entscheidungsqualität systematisch gesteuert werden.',
      not: [
        'Nicht durch Heldentum.',
        'Nicht durch Ideologie.',
        'Nicht durch Selbstvertrauen und Leidenschaft.'
      ]
    },
    problem: {
      title: 'Was ist das Problem',
      intro: 'Die meisten Katastrophen geschehen nicht, weil Menschen "irrational" sind.',
      subtitle: 'Sondern weil:',
      reasons: [
        'Druck Entscheidungen beschleunigt',
        'Moralische Narrative Zweifel deaktivieren',
        'Aufmerksamkeit gekapert wird',
        'Verantwortung abstrahiert wird',
        'Reversibilität ignoriert wird'
      ],
      conclusion: 'Unter diesen Bedingungen treffen kluge Menschen destruktive Entscheidungen.',
      approach: [
        'Daher optimiert GENSIYO nicht zuerst Ergebnisse.',
        'Es schützt zuerst Grenzen.'
      ]
    },
    sequence: {
      title: 'Die Reihenfolge, die Sie nicht überspringen können',
      subtitle: 'GENSIYO ist ein vierschichtiger Prozess.',
      warning: 'Es erlaubt kein Überspringen.',
      flow: 'Learn → Mirror → Method → Governance',
      steps: [
        {
          name: 'Learn',
          title: 'Langfristige rationale Bildung',
          description: 'Verstehen Sie irreversiblen Schaden, Verzerrungsmechanismen und typische Fehlerpfade.',
          note: 'Learn autorisiert keine Handlung.'
        },
        {
          name: 'Mirror',
          title: 'Zustandsspiegelung',
          description: 'Spiegelt "Entscheidungsbedingungen/-zustände", nicht Persönlichkeit oder Motive.',
          note: 'Mirrors Zweck: Method nicht auf instabilen Fundamenten anwenden.'
        },
        {
          name: 'Method',
          title: 'Irreversibles Entscheidungsframework',
          description: 'Behandelt speziell Entscheidungen mit irreversiblen Konsequenzen.',
          note: 'Method gibt keine Ratschläge, nur Beschränkungsstrukturen.'
        },
        {
          name: 'Governance',
          title: 'Systemschutzmaßnahmen',
          description: 'Wenn individuelle Verantwortung das Risiko nicht tragen kann, bauen Sie strukturelle Leitplanken.',
          note: 'Governance verhindert, dass irreversibler Schaden in skalierten Systemen wiederkehrt.'
        }
      ]
    },
    engineering: {
      title: 'Warum dies Technik ist, nicht Philosophie',
      intro: 'In der Systemtechnik:',
      principle: 'Wenn Ausfall irreversibel ist, übertreffen Langsamkeit und Beschränkung oft Geschwindigkeit und Optimierung.',
      application: 'GENSIYO wendet dasselbe Prinzip auf menschliche Entscheidungsfindung an.',
      success: {
        title: 'Seine Erfolgsbedingung ist zurückhaltend und streng:',
        statement: 'Nach dieser Entscheidung behalten Sie immer noch die Fähigkeit, erneut zu wählen.'
      }
    },
    rejects: {
      title: 'Was dieses Prinzip ablehnt',
      items: [
        '"Gute Absichten machen es sicher"',
        '"Selbstvertrauen gleich Klarheit"',
        '"Geschwindigkeit zeigt Fähigkeit"',
        '"Wir können es später reparieren"',
        '"Prozess beweist Legitimität"'
      ],
      conclusion: 'GENSIYO behandelt diese als "Fehlerbeschleuniger".'
    },
    promise: {
      title: 'Ein stilles Versprechen',
      lines: [
        'GENSIYO sagt Ihnen nicht, was Sie glauben sollen.',
        'Es hilft Ihnen, die Zerstörung dessen zu vermeiden, was nicht repariert werden kann.'
      ]
    }
  }
} as const

function LoadingSpinner() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="animate-spin-medium text-6xl text-purple-400">⟳</div>
    </div>
  )
}

async function FirstPrincipleContent() {
  const cookieStore = await cookies(); const langVal = cookieStore.get('lang')?.value; const lang = (langVal === 'en' || langVal === 'de' || langVal === 'zh') ? langVal : 'zh'
  const t = content[lang]

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/20 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="text-6xl mb-8">⚖️</div>
            <h1 className="text-2xl md:text-3xl font-light opacity-70">{t.hero.preTitle}</h1>
            <p className="text-3xl md:text-4xl font-light">{t.hero.statement}</p>
            <p className="text-xl opacity-80">{t.hero.description}</p>
          </div>
        </div>
      </section>

      {/* Core Principle */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-light text-center mb-8 opacity-80">
              {t.principle.title}
            </h2>
            
            <div className="p-8 bg-gradient-to-br from-amber-950/30 to-amber-900/20 border-2 border-amber-500/50 rounded-lg mb-8">
              <p className="text-2xl md:text-3xl font-light text-center leading-relaxed text-amber-300">
                {t.principle.statement}
              </p>
            </div>

            <div className="space-y-3 text-center opacity-90">
              {t.principle.not.map((line, i) => (
                <p key={i} className="text-lg">{line}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-16 bg-gray-900/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-light mb-8 text-center border-b border-gray-700 pb-4">
              {t.problem.title}
            </h2>
            
            <p className="text-xl text-center mb-6 opacity-90">{t.problem.intro}</p>
            <p className="text-lg text-center mb-6 opacity-80">{t.problem.subtitle}</p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {t.problem.reasons.map((reason, i) => (
                <div key={i} className="p-4 bg-red-950/20 border border-red-500/30 rounded-lg flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <span className="opacity-90">{reason}</span>
                </div>
              ))}
            </div>

            <p className="text-xl text-center mb-8 font-medium text-red-300">
              {t.problem.conclusion}
            </p>

            <div className="p-6 bg-gradient-to-br from-blue-950/30 to-blue-900/20 border border-blue-500/30 rounded-lg space-y-3 text-center">
              {t.problem.approach.map((line, i) => (
                <p key={i} className="text-lg opacity-90">{line}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sequence */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-light mb-4 text-center">{t.sequence.title}</h2>
            <p className="text-xl text-center mb-2 opacity-80">{t.sequence.subtitle}</p>
            <p className="text-lg text-center mb-8 text-amber-400 font-medium">{t.sequence.warning}</p>
            
            <div className="p-6 bg-gray-900/30 border border-gray-700/50 rounded-lg mb-12">
              <p className="text-2xl font-mono text-center text-blue-300">{t.sequence.flow}</p>
            </div>

            <div className="space-y-6">
              {t.sequence.steps.map((step, i) => (
                <div key={i} className="p-6 bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-700/50 rounded-lg">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 text-xl font-bold">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-light mb-2 text-blue-300">{step.name}</h3>
                      <p className="text-lg opacity-80 mb-1">{step.title}</p>
                    </div>
                  </div>
                  <p className="mb-3 opacity-90">{step.description}</p>
                  <p className="text-sm italic opacity-70 text-amber-300">{step.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engineering */}
      <section className="py-16 bg-gray-900/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-light mb-8 text-center border-b border-gray-700 pb-4">
              {t.engineering.title}
            </h2>
            
            <div className="space-y-6 text-center">
              <p className="text-lg opacity-80">{t.engineering.intro}</p>
              <p className="text-2xl font-light text-purple-300">{t.engineering.principle}</p>
              <p className="text-lg opacity-90">{t.engineering.application}</p>
            </div>

            <div className="mt-12 p-8 bg-gradient-to-br from-green-950/30 to-green-900/20 border-2 border-green-500/50 rounded-lg">
              <p className="text-lg mb-4 text-center opacity-80">{t.engineering.success.title}</p>
              <p className="text-2xl font-light text-center text-green-300 leading-relaxed">
                {t.engineering.success.statement}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rejects */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-light mb-8 text-center border-b border-gray-700 pb-4">
              {t.rejects.title}
            </h2>
            
            <div className="space-y-4 mb-8">
              {t.rejects.items.map((item, i) => (
                <div key={i} className="p-4 bg-red-950/20 border border-red-500/30 rounded-lg flex items-center gap-3">
                  <Zap className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <span className="text-lg opacity-90 line-through">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-xl text-center text-red-300 font-medium">{t.rejects.conclusion}</p>
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="py-20 bg-gradient-to-t from-gray-900/30 to-transparent">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="text-5xl mb-6">🤝</div>
            <h2 className="text-3xl font-light mb-8">{t.promise.title}</h2>
            
            <div className="space-y-4">
              {t.promise.lines.map((line, i) => (
                <p key={i} className="text-2xl font-light opacity-90">{line}</p>
              ))}
            </div>

            <div className="pt-8 flex justify-center gap-6 text-4xl">
              <span className="animate-pulse-soft">○</span>
              <span className="animate-spin-medium">⟳</span>
              <span className="animate-pulse-soft">●</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default async function FirstPrinciplePage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <FirstPrincipleContent />
    </Suspense>
  )
}

export async function generateMetadata() {
  const cookieStore = await cookies(); const langVal = cookieStore.get('lang')?.value; const lang = (langVal === 'en' || langVal === 'de' || langVal === 'zh') ? langVal : 'zh'
  const t = content[lang]
  
  return {
    title: t.meta.title,
    description: t.meta.description,
  }
}

