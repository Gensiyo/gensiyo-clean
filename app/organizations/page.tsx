'use client'
// app/organizations/page.tsx — Result-driven architecture

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  zh: {
    tag: '组织',
    title: '团队决策质量提升',
    subtitle: '不是培训，不是咨询——而是让组织第一次看见自己的决策结构',
    intro: '大多数组织决策失败，不是因为人不够聪明，而是因为结构阻止了正确信号到达决策者。GENSIYO 从结果倒推：先定义"团队决策质量"意味着什么，再设计到达那里的路径。',

    outcome_label: '目标结果',
    outcome_title: '可测量的团队决策质量',
    outcome_items: [
      { icon: '◎', label: 'ODI 组织决策完整性', desc: '结构质量 × 认知对齐 × 团队能力的综合指标' },
      { icon: '∇', label: '分歧结构化', desc: '分歧不再是权力冲突，而是可见的参数差异' },
      { icon: '●', label: '未知成本意识', desc: '组织能识别自己看不见的风险比重' },
      { icon: '◈', label: '动态战略能力', desc: '不被环境变化锁死，始终保留选择权' },
    ],

    path_label: '实现路径',
    steps: [
      {
        n: '01',
        phase: '诊断',
        title: '你的组织现在在哪里？',
        desc: '在介入之前，先看清现状。Quick Scan 在20分钟内产生组织决策健康的结构性地图——不是感觉，是参数。',
        href: '/organizations/quick-scan',
        cta: '开始 Quick Scan →',
        outputs: ['OCE™ 健康地图', '五维风险评分', '优先干预点'],
        color: '#60a5fa',
        time: '20 分钟',
      },
      {
        n: '02',
        phase: '干预',
        title: '为什么你们无法做出高质量决策？',
        desc: 'Workshop 不是培训。它是一个分歧生成器：让团队第一次共同看见彼此的认知结构差异——为什么同样的信息，不同人得出不同结论。',
        href: '/organizations/workshop',
        cta: '开始 Workshop →',
        outputs: ['团队认知分歧图', '战略概念输出', '动态调整机制'],
        color: '#a78bfa',
        time: '30–90 分钟',
      },
      {
        n: '03',
        phase: '训练',
        title: '如何系统性提升团队决策能力？',
        desc: 'Org Sandbox 把真实决策场景转化为可重复的训练环境。每次训练都累积团队的9维认知能力向量，让能力提升变得可见、可测量。',
        href: '/organizations/sandbox',
        cta: '进入 Org Sandbox →',
        outputs: ['9维团队能力向量', '集体盲区识别', '能力成长轨迹'],
        color: '#34d399',
        time: '场景式',
      },
      {
        n: '04',
        phase: '测量',
        title: '决策质量真的在提升吗？',
        desc: 'Meso Cockpit 持续追踪 ODI、团队认知覆盖、Workshop 历史和决策轨道。不是一次性评估——而是让进步变得可证明。',
        href: '/cockpit/org',
        cta: '查看 Meso Cockpit →',
        outputs: ['ODI 趋势', '团队认知地图', 'Workshop 记录'],
        color: '#c8a96e',
        time: '持续',
      },
    ],

    individual_label: '个体准备',
    individual_title: '组织层面的决策质量，建立在个体认知清醒之上',
    individual_desc: '在团队进入 Workshop 之前，每个成员应完成个体层面的认知准备。这不是要求——而是让分歧分析真正有意义的基础。',
    individual_items: [
      { label: 'Mirror IRM', desc: '认知状态与驱动力', href: '/mirror' },
      { label: 'Sandbox 训练', desc: '个人9维能力向量', href: '/sandbox' },
      { label: 'IRM-09 决策分析', desc: '真实决策的结构性分析', href: '/gen-invest/irm/irm-09' },
    ],

    framework_label: '核心框架',
    framework_title: '决策者与代价承担者的结构性分离',
    framework_desc: '在组织层面，做出决策的人和承担后果的人往往不是同一个人。这种结构性分离是大多数治理问题的根源——也是 GENSIYO 组织版要解决的核心问题。',
    framework_items: [
      { label: '生存约束优先', desc: '战略的第一目标是 Überleben。在此基础上，才是增长。' },
      { label: '未知成本管理', desc: '所有未知成本来源于系统耦合。降低无法带来结构性稳定获益的 lock-in，是管理不确定性的核心路径。' },
      { label: '动态战略调整', desc: '战略不是一次性决策，而是持续保留选择权的动态系统。' },
    ],

    contact_cta: '讨论您的组织 →',
    contact_href: '/contact',
  },

  en: {
    tag: 'Organizations',
    title: 'Improving Team Decision Quality',
    subtitle: 'Not training, not consulting — making organizations see their own decision structure for the first time',
    intro: 'Most organizational decision failures happen not because people aren\'t smart enough, but because structure prevents the right signals from reaching decision-makers. GENSIYO works backwards from outcomes: first define what "team decision quality" means, then design the path to get there.',

    outcome_label: 'Target Outcome',
    outcome_title: 'Measurable Team Decision Quality',
    outcome_items: [
      { icon: '◎', label: 'ODI — Organizational Decision Integrity', desc: 'Composite metric: structural quality × cognitive alignment × team capability' },
      { icon: '∇', label: 'Structured Divergence', desc: 'Disagreement becomes visible parameter differences, not power conflicts' },
      { icon: '●', label: 'Unknown Cost Awareness', desc: 'The organization can identify how much of its risk is invisible' },
      { icon: '◈', label: 'Dynamic Strategy Capacity', desc: 'Not locked by environmental change — always preserving optionality' },
    ],

    path_label: 'The Path',
    steps: [
      {
        n: '01',
        phase: 'Diagnose',
        title: 'Where is your organization now?',
        desc: 'Before intervention, see the current state clearly. Quick Scan produces a structural map of organizational decision health in 20 minutes — not feelings, parameters.',
        href: '/organizations/quick-scan',
        cta: 'Start Quick Scan →',
        outputs: ['OCE™ Health Map', '5-dimension risk scores', 'Priority intervention points'],
        color: '#60a5fa',
        time: '20 min',
      },
      {
        n: '02',
        phase: 'Intervene',
        title: 'Why can\'t your team make high-quality decisions?',
        desc: 'Workshop is not training. It\'s a divergence generator: letting a team see each other\'s cognitive structures for the first time — why the same information leads to different conclusions.',
        href: '/organizations/workshop',
        cta: 'Start Workshop →',
        outputs: ['Team cognitive divergence map', 'Strategy concept output', 'Dynamic adjustment mechanism'],
        color: '#a78bfa',
        time: '30–90 min',
      },
      {
        n: '03',
        phase: 'Train',
        title: 'How to systematically improve team decision capability?',
        desc: 'Org Sandbox turns real decision scenarios into repeatable training environments. Each session accumulates the team\'s 9D cognitive capability vector — making improvement visible and measurable.',
        href: '/organizations/sandbox',
        cta: 'Enter Org Sandbox →',
        outputs: ['9D team capability vector', 'Collective blind spot identification', 'Capability growth trajectory'],
        color: '#34d399',
        time: 'Scenario-based',
      },
      {
        n: '04',
        phase: 'Measure',
        title: 'Is decision quality actually improving?',
        desc: 'Meso Cockpit continuously tracks ODI, team cognitive coverage, Workshop history, and decision trajectory. Not a one-time assessment — making progress provable.',
        href: '/cockpit/org',
        cta: 'View Meso Cockpit →',
        outputs: ['ODI trend', 'Team cognitive map', 'Workshop records'],
        color: '#c8a96e',
        time: 'Ongoing',
      },
    ],

    individual_label: 'Individual Preparation',
    individual_title: 'Organizational decision quality is built on individual cognitive clarity',
    individual_desc: 'Before the team enters a Workshop, each member should complete individual cognitive preparation. This is not a requirement — it\'s the foundation that makes divergence analysis meaningful.',
    individual_items: [
      { label: 'Mirror IRM', desc: 'Cognitive state and drive', href: '/mirror' },
      { label: 'Sandbox Training', desc: 'Personal 9D capability vector', href: '/sandbox' },
      { label: 'IRM-09 Decision Analysis', desc: 'Structural analysis of a real decision', href: '/gen-invest/irm/irm-09' },
    ],

    framework_label: 'Core Framework',
    framework_title: 'Structural separation of decision-maker and cost-bearer',
    framework_desc: 'At the organizational level, the person making decisions and the person bearing consequences are often not the same. This structural separation is the root of most governance problems — and what GENSIYO Organizations is designed to address.',
    framework_items: [
      { label: 'Survival Constraint First', desc: 'The primary goal of strategy is Überleben. Growth comes after.' },
      { label: 'Unknown Cost Management', desc: 'All unknown costs originate from system coupling. Reducing lock-in is the core path to managing uncertainty.' },
      { label: 'Dynamic Strategy Adjustment', desc: 'Strategy is not a one-time decision — it\'s a dynamic system that continuously preserves optionality.' },
    ],

    contact_cta: 'Discuss your organization →',
    contact_href: '/contact',
  },

  de: {
    tag: 'Organisationen',
    title: 'Verbesserung der Team-Entscheidungsqualität',
    subtitle: 'Kein Training, keine Beratung — Organisationen sehen ihre eigene Entscheidungsstruktur zum ersten Mal',
    intro: 'Die meisten organisationalen Entscheidungsversagen passieren nicht, weil Menschen nicht klug genug sind, sondern weil Struktur verhindert, dass die richtigen Signale die Entscheidungsträger erreichen.',

    outcome_label: 'Ziel',
    outcome_title: 'Messbare Team-Entscheidungsqualität',
    outcome_items: [
      { icon: '◎', label: 'ODI — Organisationale Entscheidungsintegrität', desc: 'Verbundindikator: Strukturqualität × kognitive Ausrichtung × Teamfähigkeit' },
      { icon: '∇', label: 'Strukturierte Divergenz', desc: 'Meinungsverschiedenheiten werden sichtbare Parameterunterschiede, keine Machtkonflikte' },
      { icon: '●', label: 'Unbekannte Kostenbewusstsein', desc: 'Die Organisation kann erkennen, wie viel ihres Risikos unsichtbar ist' },
      { icon: '◈', label: 'Dynamische Strategiekapazität', desc: 'Nicht durch Umweltveränderungen gesperrt — immer Optionalität bewahren' },
    ],

    path_label: 'Der Weg',
    steps: [
      {
        n: '01', phase: 'Diagnostizieren',
        title: 'Wo steht Ihre Organisation jetzt?',
        desc: 'Vor der Intervention den aktuellen Zustand klären. Quick Scan erstellt in 20 Minuten eine strukturelle Karte der organisationalen Entscheidungsgesundheit.',
        href: '/organizations/quick-scan', cta: 'Quick Scan starten →',
        outputs: ['OCE™ Gesundheitskarte', '5-Dimensions-Risikoscores', 'Prioritäre Interventionspunkte'],
        color: '#60a5fa', time: '20 Min',
      },
      {
        n: '02', phase: 'Intervenieren',
        title: 'Warum kann Ihr Team keine hochwertigen Entscheidungen treffen?',
        desc: 'Workshop ist kein Training. Es ist ein Divergenz-Generator: Das Team sieht die kognitiven Strukturen des anderen zum ersten Mal.',
        href: '/organizations/workshop', cta: 'Workshop starten →',
        outputs: ['Team-Kognitionsdivergenz-Karte', 'Strategiekonzept-Output', 'Dynamischer Anpassungsmechanismus'],
        color: '#a78bfa', time: '30–90 Min',
      },
      {
        n: '03', phase: 'Trainieren',
        title: 'Wie kann die Team-Entscheidungsfähigkeit systematisch verbessert werden?',
        desc: 'Org Sandbox verwandelt reale Entscheidungsszenarien in wiederholbare Trainingsumgebungen.',
        href: '/organizations/sandbox', cta: 'Org Sandbox betreten →',
        outputs: ['9D Team-Fähigkeitsvektor', 'Kollektive blinde Flecken', 'Fähigkeitswachstumslaufbahn'],
        color: '#34d399', time: 'Szenariobasiert',
      },
      {
        n: '04', phase: 'Messen',
        title: 'Verbessert sich die Entscheidungsqualität wirklich?',
        desc: 'Meso Cockpit verfolgt kontinuierlich ODI, Team-Kognitionsabdeckung, Workshop-Historie und Entscheidungslaufbahn.',
        href: '/cockpit/org', cta: 'Meso Cockpit ansehen →',
        outputs: ['ODI-Trend', 'Team-Kognitionskarte', 'Workshop-Aufzeichnungen'],
        color: '#c8a96e', time: 'Laufend',
      },
    ],

    individual_label: 'Individuelle Vorbereitung',
    individual_title: 'Organisationale Entscheidungsqualität baut auf individueller kognitiver Klarheit auf',
    individual_desc: 'Bevor das Team einen Workshop betritt, sollte jedes Mitglied die individuelle kognitive Vorbereitung abschließen.',
    individual_items: [
      { label: 'Mirror IRM', desc: 'Kognitiver Zustand und Antrieb', href: '/mirror' },
      { label: 'Sandbox-Training', desc: 'Persönlicher 9D-Fähigkeitsvektor', href: '/sandbox' },
      { label: 'IRM-09 Entscheidungsanalyse', desc: 'Strukturanalyse einer echten Entscheidung', href: '/gen-invest/irm/irm-09' },
    ],

    framework_label: 'Kernframework',
    framework_title: 'Strukturelle Trennung von Entscheidungsträger und Kostenträger',
    framework_desc: 'Auf der organisationalen Ebene sind die Person, die Entscheidungen trifft, und die Person, die die Folgen trägt, oft nicht dieselbe.',
    framework_items: [
      { label: 'Überlebensrestriktion zuerst', desc: 'Das primäre Ziel der Strategie ist Überleben. Wachstum kommt danach.' },
      { label: 'Unbekannte Kostenverwaltung', desc: 'Alle unbekannten Kosten stammen aus Systemkopplung. Lock-in reduzieren ist der Kernweg.' },
      { label: 'Dynamische Strategieanpassung', desc: 'Strategie ist keine einmalige Entscheidung — sie ist ein dynamisches System.' },
    ],

    contact_cta: 'Ihre Organisation besprechen →',
    contact_href: '/contact',
  },
}

export default function OrganizationsPage() {
  const { lang } = useLang()
  const t = content[lang as keyof typeof content] ?? content.zh

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '80px', paddingBottom: '72px' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase' as const, color: 'var(--gs-accent)', marginBottom: '20px' }}>
            {t.tag}
          </div>
          <h1 style={{ fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(36px, 5vw, 68px)', fontWeight: 300, letterSpacing: '0.02em', lineHeight: 1.1, color: 'var(--gs-warm-white)', marginBottom: '20px' }}>
            {t.title}
          </h1>
          <p style={{ fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(15px, 2vw, 20px)', fontStyle: 'italic', color: 'var(--gs-fog)', marginBottom: '28px' }}>
            {t.subtitle}
          </p>
          <p style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300, lineHeight: 1.8, color: 'rgba(196,213,222,0.75)', maxWidth: '680px' }}>
            {t.intro}
          </p>
        </div>
      </div>

      <div style={{ height: '4px', background: 'linear-gradient(90deg, var(--gs-accent), transparent)', maxWidth: '1320px', margin: '0 auto' }} />

      {/* ── Reframe Table ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase' as const, color: 'var(--gs-accent)', marginBottom: '8px' }}>
          {lang === 'zh' ? '重新定义' : lang === 'de' ? 'Neudefinition' : 'Redefinition'}
        </div>
        <h2 style={{ fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(20px,3vw,28px)', fontWeight: 300, color: '#e8e6e0', marginBottom: '24px', lineHeight: 1.2 }}>
          {lang === 'zh' ? '团队协作的深层定义' : lang === 'de' ? 'Die tiefere Definition von Teamarbeit' : 'The deeper definition of team collaboration'}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', marginBottom: '72px' }}>
          {[
            { old: lang==='zh'?'信息共享':lang==='de'?'Informationsaustausch':'Information sharing',        next: lang==='zh'?'共同现实感':lang==='de'?'Gemeinsames Realitätsgefühl':'Shared reality' },
            { old: lang==='zh'?'项目同步':lang==='de'?'Projektsynchronisation':'Project sync',                next: lang==='zh'?'判断结构校准':lang==='de'?'Urteilsstruktur-Kalibrierung':'Judgment calibration' },
            { old: lang==='zh'?'头脑风暴':lang==='de'?'Brainstorming':'Brainstorming',                        next: lang==='zh'?'结构沉淀':lang==='de'?'Strukturelle Destillation':'Structural distillation' },
            { old: lang==='zh'?'解决冲突':lang==='de'?'Konfliktlösung':'Resolving conflict',                  next: lang==='zh'?'承受认知不适':lang==='de'?'Kognitive Reibung aushalten':'Bearing cognitive discomfort' },
            { old: lang==='zh'?'快速决策':lang==='de'?'Schnelle Entscheidung':'Fast decisions',               next: lang==='zh'?'长期结构形成':lang==='de'?'Langfristige Strukturbildung':'Long-term structure formation' },
            { old: lang==='zh'?'团队效率':lang==='de'?'Teameffizienz':'Team efficiency',                      next: lang==='zh'?'协作质量管理':lang==='de'?'Kollaborationsqualität':'Collaboration quality' },
            { old: lang==='zh'?'统一观点':lang==='de'?'Einheitliche Meinung':'Unified opinion',               next: lang==='zh'?'共同结构语言':lang==='de'?'Gemeinsame Struktursprache':'Shared structural language' },
          ].map((row, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '12px', alignItems: 'center', padding: '12px 16px', background: i%2===0 ? '#111118' : '#0d0d14' }}>
              <span style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', color: '#9ca3af', textDecoration: 'line-through' }}>{row.old}</span>
              <span style={{ color: 'var(--gs-accent)', fontSize: '14px' }}>→</span>
              <span style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: '#e8e6e0' }}>{row.next}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Outcome ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase' as const, color: 'var(--gs-accent)', marginBottom: '8px' }}>
          {t.outcome_label}
        </div>
        <h2 style={{ fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(22px,3vw,32px)', fontWeight: 300, color: '#e8e6e0', marginBottom: '32px', lineHeight: 1.2 }}>
          {t.outcome_title}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px,1fr))', gap: '2px' }}>
          {t.outcome_items.map((item, i) => (
            <div key={i} style={{ padding: '24px', background: 'var(--gs-navy-deep)', borderLeft: '3px solid var(--gs-accent)' }}>
              <div style={{ fontFamily: 'var(--gs-font-display)', fontSize: '24px', fontWeight: 200, color: 'var(--gs-accent)', marginBottom: '10px' }}>{item.icon}</div>
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: '#e8e6e0', marginBottom: '8px', letterSpacing: '0.04em' }}>{item.label}</div>
              <p style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300, color: 'rgba(196,213,222,0.65)', lineHeight: 1.7 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Four Steps ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase' as const, color: 'var(--gs-fog)', marginBottom: '48px' }}>
          {t.path_label}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '2px' }}>
          {t.steps.map((step, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '0' }}>
              {/* Step number */}
              <div style={{ padding: '32px 24px', background: 'var(--gs-navy-deep)', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'flex-start', gap: '8px', paddingTop: '36px' }}>
                <div style={{ fontFamily: 'var(--gs-font-display)', fontSize: '40px', fontWeight: 200, color: step.color, lineHeight: 1 }}>{step.n}</div>
                <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase' as const, color: step.color }}>{step.phase}</div>
                <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '9px', color: 'var(--gs-fog)', background: `${step.color}14`, border: `1px solid ${step.color}33`, padding: '2px 8px', borderRadius: '3px', marginTop: '4px' }}>{step.time}</div>
              </div>
              {/* Step content */}
              <div style={{ padding: '32px', background: 'var(--gs-warm-white)', borderLeft: `3px solid ${step.color}` }}>
                <h3 style={{ fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(18px,2.5vw,24px)', fontWeight: 400, color: '#e8e6e0', marginBottom: '12px', lineHeight: 1.3 }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300, lineHeight: 1.8, color: '#9ca3af', marginBottom: '20px', maxWidth: '600px' }}>
                  {step.desc}
                </p>
                {/* Outputs */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' as const, marginBottom: '20px' }}>
                  {step.outputs.map((o, j) => (
                    <span key={j} style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600, letterSpacing: '0.06em', color: step.color, background: `${step.color}10`, border: `1px solid ${step.color}30`, padding: '3px 10px', borderRadius: '3px' }}>
                      {o}
                    </span>
                  ))}
                </div>
                <Link href={step.href} style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em', color: '#e8e6e0', background: step.color, padding: '10px 24px', textDecoration: 'none', display: 'inline-block', transition: 'opacity 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                  {step.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Individual Preparation ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{ background: 'var(--gs-navy-deep)', padding: '48px', border: '1px solid rgba(167,139,250,0.15)' }}>
          <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase' as const, color: '#a78bfa', marginBottom: '12px' }}>
            {t.individual_label}
          </div>
          <h2 style={{ fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(18px,2.5vw,26px)', fontWeight: 300, color: 'var(--gs-warm-white)', marginBottom: '12px', lineHeight: 1.3 }}>
            {t.individual_title}
          </h2>
          <p style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300, lineHeight: 1.8, color: 'rgba(196,213,222,0.65)', marginBottom: '28px', maxWidth: '600px' }}>
            {t.individual_desc}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '2px' }}>
            {t.individual_items.map((item, i) => (
              <Link key={i} href={item.href} style={{ padding: '20px 24px', background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.12)', textDecoration: 'none', transition: 'border-color 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(167,139,250,0.35)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(167,139,250,0.12)')}>
                <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: '#a78bfa', marginBottom: '6px' }}>{item.label}</div>
                <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 300, color: 'rgba(196,213,222,0.5)', lineHeight: 1.5 }}>{item.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Framework ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 80px' }}>
        <div style={{ borderLeft: '3px solid var(--gs-accent)', paddingLeft: '28px', marginBottom: '40px' }}>
          <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase' as const, color: 'var(--gs-fog)', marginBottom: '12px' }}>
            {t.framework_label}
          </div>
          <h2 style={{ fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(18px,2.5vw,28px)', fontWeight: 300, color: '#e8e6e0', marginBottom: '12px', lineHeight: 1.3 }}>
            {t.framework_title}
          </h2>
          <p style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300, color: '#9ca3af', lineHeight: 1.8, maxWidth: '640px' }}>
            {t.framework_desc}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '2px', marginBottom: '48px' }}>
          {t.framework_items.map((item, i) => (
            <div key={i} style={{ padding: '28px 24px', background: 'var(--gs-warm-white)', borderBottom: '2px solid var(--gs-rule)' }}>
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase' as const, color: 'var(--gs-accent)', marginBottom: '12px' }}>
                {item.label}
              </div>
              <p style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300, lineHeight: 1.75, color: '#9ca3af' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ── Consulting Pricing ── */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase' as const, color: 'var(--gs-fog)', marginBottom: '8px' }}>
            {lang === 'zh' ? '深度咨询定价' : lang === 'de' ? 'Beratungspreise' : 'Consulting Pricing'}
          </div>
          <p style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300, color: '#9ca3af', lineHeight: 1.7, marginBottom: '28px', maxWidth: '600px' }}>
            {lang === 'zh'
              ? '当自助工具揭示了需要专业引导的深层结构问题时——人工参与的深度干预，以战略可行为目标。'
              : lang === 'de'
                ? 'Wenn selbstgesteuerte Tools ein tiefes strukturelles Problem aufdecken, das professionelle Führung erfordert.'
                : 'When self-directed tools reveal a structural problem requiring professional guidance — human-facilitated deep intervention, with strategic viability as the goal.'}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: '2px' }}>
            {[
              {
                name: lang === 'zh' ? 'Executive Session' : 'Executive Session',
                duration: lang === 'zh' ? '2 小时' : lang === 'de' ? '2 Stunden' : '2 hours',
                price: '€3,000 – €8,000',
                size: lang === 'zh' ? '5–10 人' : lang === 'de' ? '5–10 Personen' : '5–10 people',
                desc: lang === 'zh'
                  ? '高管团队首次看见认知结构差异。冲突去人格化，从权力争论变成参数分析。'
                  : lang === 'de'
                    ? 'Führungsteam sieht zum ersten Mal kognitive Strukturunterschiede.'
                    : 'Leadership team sees cognitive structure differences for the first time. Conflict depersonalized.',
                color: '#60a5fa',
              },
              {
                name: lang === 'zh' ? 'Structural Diagnosis Lab' : 'Structural Diagnosis Lab',
                duration: lang === 'zh' ? '半天' : lang === 'de' ? 'Halbtag' : 'Half-day',
                price: '€8,000 – €20,000',
                size: lang === 'zh' ? '跨团队 8–20 人' : lang === 'de' ? 'Cross-Team 8–20 Personen' : 'Cross-team 8–20 people',
                desc: lang === 'zh'
                  ? '深度系统映射 + 组织认知图谱 + 2–3个结构干预方案。'
                  : lang === 'de'
                    ? 'Tiefe Systemkartierung + Org-Kognitionskarte + 2–3 Strukturinterventionen.'
                    : 'Deep system mapping + org cognitive map + 2–3 structural intervention designs.',
                color: '#a78bfa',
              },
              {
                name: lang === 'zh' ? 'Organizational Rewiring Lab' : 'Organizational Rewiring Lab',
                duration: lang === 'zh' ? '全天' : lang === 'de' ? 'Ganztag' : 'Full day',
                price: '€20,000 – €50,000+',
                size: lang === 'zh' ? '领导层 + 跨部门' : lang === 'de' ? 'Führung + cross-dept' : 'Leadership + cross-department',
                desc: lang === 'zh'
                  ? '改变组织的决策操作系统。包含完整 OrgIRM + 决策机制重构 + 3个月后续校准。'
                  : lang === 'de'
                    ? 'Veränderung des Entscheidungsbetriebssystems der Organisation.'
                    : 'Change the organizational decision OS. Full OrgIRM + decision mechanism redesign + 3-month follow-up.',
                color: '#c8a96e',
              },
            ].map((tier, i) => (
              <div key={i} style={{ padding: '28px', background: 'var(--gs-warm-white)', borderTop: `3px solid ${tier.color}` }}>
                <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600, letterSpacing: '0.12em', color: tier.color, background: `${tier.color}14`, border: `1px solid ${tier.color}33`, padding: '2px 8px', display: 'inline-block', marginBottom: '12px', textTransform: 'uppercase' as const }}>
                  {tier.duration} · {tier.size}
                </div>
                <h3 style={{ fontFamily: 'var(--gs-font-display)', fontSize: '18px', fontWeight: 400, color: '#e8e6e0', marginBottom: '8px' }}>
                  {tier.name}
                </h3>
                <div style={{ fontFamily: 'var(--gs-font-display)', fontSize: '20px', fontWeight: 200, color: tier.color, marginBottom: '12px' }}>
                  {tier.price}
                </div>
                <p style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300, color: '#9ca3af', lineHeight: 1.7 }}>
                  {tier.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center' as const }}>
          <Link href={t.contact_href} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', background: '#c8a96e', color: '#0a0806', fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 500, letterSpacing: '0.04em', textDecoration: 'none', borderRadius: '8px', transition: 'background 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--gs-navy)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--gs-navy-deep)')}>
            {t.contact_cta}
          </Link>
        </div>
      </div>

    </div>
  )
}

