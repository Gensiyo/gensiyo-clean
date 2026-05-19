"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

const content: Record<Lang, {
  label: string;
  title: string;
  subtitle: string;
  what: string;
  whatDesc: string;
  whyTitle: string;
  whyItems: string[];
  processTitle: string;
  groups: { num: string; title: string; desc: string }[];
  outputTitle: string;
  outputItems: string[];
  cta: string;
  back: string;
  time: string;
}> = {
  en: {
    label: "IRM — 02",
    title: "Knowledge Framework",
    subtitle: "What does your professional training let you see — and not see?",
    what: "Every expert has a framework. Every framework has a boundary.",
    whatDesc: "Your expertise is built on years of learning and experience. It makes you sharp in certain domains. But it also creates systematic blind spots — things your framework is structurally unable to see. GENSIYO maps both.",
    whyTitle: "Why this matters",
    whyItems: [
      "Most people confuse the edge of their framework with the edge of reality",
      "Expertise in one domain creates predictable blind spots in adjacent ones",
      "Knowing where your framework fails is as valuable as knowing where it works",
    ],
    processTitle: "Four question groups",
    groups: [
      { num: "01", title: "Knowledge Formation", desc: "How your core judgment was built — explicit theory, tacit experience, or something in between" },
      { num: "02", title: "Framework Boundary", desc: "Where your knowledge transfers well across domains — and where it breaks down" },
      { num: "03", title: "Blind Zone Detection", desc: "The dimensions you systematically under-weight in your judgments" },
      { num: "04", title: "Framework Elasticity", desc: "How open your framework is to being updated by new information" },
    ],
    outputTitle: "What you receive",
    outputItems: [
      "Your knowledge structure profile (explicit / tacit / meta)",
      "Framework transferability assessment",
      "Systematic blind zone report",
      "Framework elasticity index",
    ],
    cta: "Begin IRM-02",
    back: "← Back to Mirror",
    time: "~9 min · 13 questions",
  },
  de: {
    label: "IRM — 02",
    title: "Wissensrahmen",
    subtitle: "Was lässt Ihre professionelle Ausbildung Sie sehen — und nicht sehen?",
    what: "Jeder Experte hat einen Rahmen. Jeder Rahmen hat eine Grenze.",
    whatDesc: "Ihre Expertise basiert auf jahrelangem Lernen und Erfahrung. Sie macht Sie in bestimmten Bereichen scharf. Aber sie schafft auch systematische blinde Flecken — Dinge, die Ihr Rahmen strukturell nicht sehen kann. GENSIYO kartiert beides.",
    whyTitle: "Warum das wichtig ist",
    whyItems: [
      "Die meisten Menschen verwechseln die Grenze ihres Rahmens mit der Grenze der Realität",
      "Expertise in einer Domäne schafft vorhersehbare blinde Flecken in angrenzenden",
      "Zu wissen, wo Ihr Rahmen versagt, ist genauso wertvoll wie zu wissen, wo er funktioniert",
    ],
    processTitle: "Vier Fragegruppen",
    groups: [
      { num: "01", title: "Wissensbildung", desc: "Wie Ihr Kernurteil aufgebaut wurde — explizite Theorie, implizite Erfahrung oder etwas dazwischen" },
      { num: "02", title: "Rahmengrenze", desc: "Wo Ihr Wissen gut auf andere Domänen übertragbar ist — und wo es abbricht" },
      { num: "03", title: "Blindzonenerkennung", desc: "Die Dimensionen, die Sie in Ihren Urteilen systematisch untergewichten" },
      { num: "04", title: "Rahmenelastizität", desc: "Wie offen Ihr Rahmen ist, durch neue Informationen aktualisiert zu werden" },
    ],
    outputTitle: "Was Sie erhalten",
    outputItems: [
      "Ihr Wissensstrukturprofil (explizit / implizit / meta)",
      "Rahmen-Übertragbarkeits-Bewertung",
      "Systematischer Blindzonenbericht",
      "Rahmenelastizitätsindex",
    ],
    cta: "IRM-02 beginnen",
    back: "← Zurück zu Mirror",
    time: "ca. 9 Min · 13 Fragen",
  },
  zh: {
    label: "IRM — 02",
    title: "知识框架边界",
    subtitle: "你的专业训练让你看见什么——同时让你看不见什么？",
    what: "每个专家都有框架。每个框架都有边界。",
    whatDesc: "你的专业知识建立在多年的学习和经验之上。它让你在某些领域非常敏锐。但它同时也制造了系统性的盲区——你的框架在结构上无法看见的东西。GENSIYO 把两者都显性化。",
    whyTitle: "为什么重要",
    whyItems: [
      "大多数人把框架的边界误认为是现实的边界",
      "在一个领域的专业知识，会在相邻领域制造可预测的盲区",
      "知道你的框架在哪里失效，和知道它在哪里有效一样有价值",
    ],
    processTitle: "四个问题组",
    groups: [
      { num: "01", title: "知识形成", desc: "你的核心判断是如何建立的——显性理论、隐性经验，还是两者之间" },
      { num: "02", title: "框架边界", desc: "你的知识在哪里可以很好地迁移到其他领域——在哪里会失效" },
      { num: "03", title: "盲区识别", desc: "你在判断中系统性低估的维度" },
      { num: "04", title: "框架弹性", desc: "你的框架对被新信息更新的开放程度" },
    ],
    outputTitle: "你将获得",
    outputItems: [
      "你的知识结构图谱（显性/隐性/元认知）",
      "框架可迁移性评估",
      "系统性盲区报告",
      "框架弹性指数",
    ],
    cta: "开始 IRM-02",
    back: "← 返回 Mirror",
    time: "约 9 分钟 · 13 个问题",
  },
};

export default function IRM02IntroPage() {
  const { lang } = useLang();
  const safeLang: Lang = (["en", "de", "zh"] as Lang[]).includes(lang as Lang) ? (lang as Lang) : "en";
  const t = content[safeLang];
  const isZh = safeLang === "zh";
  const serif = isZh ? "'Noto Serif SC', Georgia, serif" : "'Fraunces', Georgia, serif";
  const mono = "'DM Mono', monospace";

  return (
    <div style={{ background: "#0a0a0f", color: "#e8e6e0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        .i2-f1 { animation: fadeUp .7s ease both; }
        .i2-f2 { animation: fadeUp .7s .1s ease both; }
        .i2-f3 { animation: fadeUp .7s .2s ease both; }
        .i2-f4 { animation: fadeUp .7s .3s ease both; }
        .i2-group { display:grid; grid-template-columns:48px 1fr; gap:1.25rem; padding:1.5rem; border:1px solid #1a1a22; background:#0d0d14; transition:border-color .25s,background .25s; align-items:start; }
        .i2-group:hover { border-color:rgba(200,169,110,.3); background:linear-gradient(135deg,#100e06,#0d0d14); }
        .i2-why { display:flex; align-items:flex-start; gap:.75rem; padding:.6rem 0; font-size:.82rem; color:#7a7870; line-height:1.6; }
        .i2-out { display:flex; align-items:center; gap:.75rem; padding:.75rem 0; border-bottom:1px solid #131318; font-size:.82rem; }
        .i2-out:last-child { border-bottom:none; }
        .i2-cta { display:inline-flex; align-items:center; gap:.6rem; padding:1rem 2.5rem; background:#c8a96e; color:#0a0806; font-family:'DM Mono',monospace; font-size:.72rem; letter-spacing:.12em; text-transform:uppercase; font-weight:500; text-decoration:none; transition:opacity .2s,transform .15s; }
        .i2-cta:hover { opacity:.85; transform:translateY(-1px); }
        .i2-back { font-family:'DM Mono',monospace; font-size:.65rem; letter-spacing:.12em; color:#3a3a48; text-decoration:none; transition:color .2s; }
        .i2-back:hover { color:#c8a96e; }
        .i2-noise { position:fixed; inset:0; pointer-events:none; opacity:.018; z-index:9999; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); background-size:200px 200px; }
      `}</style>
      <div className="i2-noise" />
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "8rem 2rem 6rem" }}>

        <div className="i2-f1" style={{ marginBottom: "3rem" }}>
          <Link href="/mirror" className="i2-back">{t.back}</Link>
        </div>

        <div className="i2-f2" style={{ marginBottom: "4rem" }}>
          <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".28em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "1rem" }}>{t.label}</p>
          <h1 style={{ fontFamily: serif, fontSize: "clamp(2.5rem,6vw,5rem)", fontWeight: 200, letterSpacing: isZh ? ".02em" : "-.03em", lineHeight: 1.0, color: "#f0ede6", marginBottom: "1.25rem" }}>{t.title}</h1>
          <p style={{ fontFamily: serif, fontSize: "clamp(1rem,2vw,1.3rem)", fontWeight: 300, color: "#6a6860", letterSpacing: isZh ? ".03em" : "-.01em", lineHeight: 1.5 }}>{t.subtitle}</p>
        </div>

        <div className="i2-f3" style={{ marginBottom: "4rem", borderLeft: "2px solid #c8a96e", paddingLeft: "1.75rem" }}>
          <p style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: "#c8a96e", letterSpacing: isZh ? ".04em" : "-.01em", marginBottom: ".75rem", lineHeight: 1.5 }}>{t.what}</p>
          <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".85rem", color: "#7a7870", lineHeight: 1.85, letterSpacing: isZh ? ".04em" : ".02em" }}>{t.whatDesc}</p>
        </div>

        <div className="i2-f4" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>
          <div>
            <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".22em", color: "#3a3a48", textTransform: "uppercase", marginBottom: "1.25rem" }}>{t.whyTitle}</p>
            <div style={{ marginBottom: "3rem" }}>
              {t.whyItems.map((item, i) => (
                <div key={i} className="i2-why">
                  <span style={{ color: "#c8a96e", fontFamily: mono, fontSize: ".55rem", flexShrink: 0, marginTop: ".2rem" }}>→</span>
                  {item}
                </div>
              ))}
            </div>
            <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".22em", color: "#3a3a48", textTransform: "uppercase", marginBottom: "1.25rem" }}>{t.outputTitle}</p>
            <div style={{ border: "1px solid #1a1a22", padding: "1.5rem", background: "#0d0d14" }}>
              {t.outputItems.map((item, i) => (
                <div key={i} className="i2-out" style={{ fontFamily: isZh ? serif : mono, color: "#9a9890", letterSpacing: isZh ? ".03em" : ".01em" }}>
                  <span style={{ fontFamily: mono, fontSize: ".55rem", color: "#c8a96e", flexShrink: 0 }}>0{i + 1}</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".22em", color: "#3a3a48", textTransform: "uppercase", marginBottom: "1.25rem" }}>{t.processTitle}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {t.groups.map((g) => (
                <div key={g.num} className="i2-group">
                  <div style={{ fontFamily: mono, fontSize: ".6rem", color: "#c8a96e", letterSpacing: ".1em", paddingTop: ".2rem" }}>{g.num}</div>
                  <div>
                    <p style={{ fontFamily: serif, fontSize: "1rem", fontWeight: 300, color: "#e8e6e0", letterSpacing: isZh ? ".02em" : "-.01em", marginBottom: ".4rem" }}>{g.title}</p>
                    <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".72rem", color: "#5a5850", lineHeight: 1.6, letterSpacing: isZh ? ".03em" : ".01em" }}>{g.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: "4rem", paddingTop: "3rem", borderTop: "1px solid #1a1a22", display: "flex", alignItems: "center", gap: "2rem" }}>
          <Link href="/mirror/irm-02/check" className="i2-cta">{t.cta} <span style={{ fontSize: "1rem" }}>→</span></Link>
          <p style={{ fontFamily: mono, fontSize: ".62rem", color: "#2a2a38", letterSpacing: ".12em" }}>{t.time}</p>
        </div>
      </div>
    </div>
  );
}


