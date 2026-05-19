// app/privacy/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← GENSIYO",
    badge: "法律文件",
    title: "隐私政策",
    updated: "最后更新：2025年1月",
    sections: [
      {
        heading: "我们收集哪些数据",
        body: "GENSIYO 收集您在使用平台过程中主动提供的信息，包括：账户注册信息（邮箱地址）、Sandbox 挑战的回答和评分、Mirror 评估结果、以及您的语言偏好设置。我们不收集任何敏感个人信息。",
      },
      {
        heading: "我们如何使用数据",
        body: "您的数据仅用于提供和改善 GENSIYO 的核心功能：生成您的能力向量、追踪认知成长轨迹、个性化您的学习体验。我们不会将您的个人数据出售给第三方，也不会用于广告目的。",
      },
      {
        heading: "数据存储与安全",
        body: "所有数据存储在欧盟境内的服务器上，符合 GDPR 要求。我们采用行业标准的加密措施保护数据传输和存储安全。",
      },
      {
        heading: "您的权利",
        body: "根据 GDPR，您有权随时访问、更正、导出或删除您的个人数据。如需行使这些权利，请通过下方联系方式与我们联系。",
      },
      {
        heading: "Cookie",
        body: "我们使用必要的 Cookie 维持登录状态和语言偏好。我们不使用追踪 Cookie 或第三方分析服务。",
      },
      {
        heading: "联系我们",
        body: "如有隐私相关问题，请发送邮件至：privacy@gensiyo.com",
      },
    ],
  },
  en: {
    back: "← GENSIYO",
    badge: "Legal",
    title: "Privacy Policy",
    updated: "Last updated: January 2025",
    sections: [
      {
        heading: "What data we collect",
        body: "GENSIYO collects information you actively provide while using the platform, including: account registration details (email address), Sandbox challenge responses and scores, Mirror assessment results, and language preference settings. We do not collect sensitive personal information.",
      },
      {
        heading: "How we use data",
        body: "Your data is used solely to provide and improve GENSIYO's core functions: generating your capability vector, tracking cognitive growth trajectories, and personalising your learning experience. We do not sell your personal data to third parties or use it for advertising purposes.",
      },
      {
        heading: "Data storage and security",
        body: "All data is stored on servers within the European Union, in compliance with GDPR. We use industry-standard encryption to protect data in transit and at rest.",
      },
      {
        heading: "Your rights",
        body: "Under GDPR, you have the right to access, correct, export, or delete your personal data at any time. To exercise these rights, please contact us using the details below.",
      },
      {
        heading: "Cookies",
        body: "We use essential cookies to maintain login state and language preferences. We do not use tracking cookies or third-party analytics services.",
      },
      {
        heading: "Contact",
        body: "For privacy-related questions, please email: privacy@gensiyo.com",
      },
    ],
  },
  de: {
    back: "← GENSIYO",
    badge: "Rechtliches",
    title: "Datenschutzerklärung",
    updated: "Zuletzt aktualisiert: Januar 2025",
    sections: [
      {
        heading: "Welche Daten wir erheben",
        body: "GENSIYO erhebt Informationen, die Sie bei der Nutzung der Plattform aktiv bereitstellen, darunter: Kontodaten (E-Mail-Adresse), Antworten und Bewertungen bei Sandbox-Herausforderungen, Mirror-Bewertungsergebnisse und Spracheinstellungen. Wir erheben keine sensiblen personenbezogenen Daten.",
      },
      {
        heading: "Wie wir Daten verwenden",
        body: "Ihre Daten werden ausschließlich zur Bereitstellung und Verbesserung der Kernfunktionen von GENSIYO verwendet: Erstellung Ihres Fähigkeitsvektors, Verfolgung kognitiver Wachstumstrajektorien und Personalisierung Ihrer Lernerfahrung. Wir verkaufen Ihre personenbezogenen Daten nicht an Dritte und verwenden sie nicht für Werbezwecke.",
      },
      {
        heading: "Datenspeicherung und Sicherheit",
        body: "Alle Daten werden auf Servern innerhalb der Europäischen Union gespeichert und entsprechen den DSGVO-Anforderungen. Wir verwenden branchenübliche Verschlüsselung zum Schutz von Daten bei der Übertragung und Speicherung.",
      },
      {
        heading: "Ihre Rechte",
        body: "Gemäß DSGVO haben Sie das Recht, jederzeit auf Ihre personenbezogenen Daten zuzugreifen, diese zu berichtigen, zu exportieren oder zu löschen. Zur Ausübung dieser Rechte kontaktieren Sie uns bitte über die unten angegebenen Kontaktdaten.",
      },
      {
        heading: "Cookies",
        body: "Wir verwenden notwendige Cookies zur Aufrechterhaltung des Anmeldestatus und der Spracheinstellungen. Wir verwenden keine Tracking-Cookies oder Drittanbieter-Analysedienste.",
      },
      {
        heading: "Kontakt",
        body: "Bei datenschutzbezogenen Fragen wenden Sie sich bitte per E-Mail an: privacy@gensiyo.com",
      },
    ],
  },
};

export default async function PrivacyPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{LEGAL_CSS}</style>
      <div className="legal-root"><div className="legal-inner">
        <Link href="/" className="legal-back">{t.back}</Link>
        <div className="legal-badge">{t.badge}</div>
        <h1 className="legal-title">{t.title}</h1>
        <p className="legal-updated">{t.updated}</p>
        <div className="legal-sections">
          {t.sections.map((s, i) => (
            <div key={i} className="legal-section">
              <h2 className="legal-heading">{s.heading}</h2>
              <p className="legal-body">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="legal-footer-nav">
          <Link href="/terms" className="legal-sibling-link">{lang === "zh" ? "服务条款" : lang === "de" ? "AGB" : "Terms"} →</Link>
          <Link href="/imprint" className="legal-sibling-link">{lang === "zh" ? "版权信息" : lang === "de" ? "Impressum" : "Imprint"} →</Link>
        </div>
      </div></div>
    </>
  );
}

const LEGAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.legal-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.legal-inner{max-width:680px;margin:0 auto}
.legal-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.legal-back:hover{color:#f0f0f8}
.legal-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.legal-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,48px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:10px}
.legal-updated{font-size:12px;color:#4b5563;margin-bottom:48px;font-family:'DM Sans',sans-serif}
.legal-sections{display:flex;flex-direction:column;gap:0}
.legal-section{padding:24px 0;border-bottom:1px solid rgba(255,255,255,.06)}
.legal-section:first-child{border-top:1px solid rgba(255,255,255,.06)}
.legal-heading{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;letter-spacing:.04em;color:#d1d5db;margin-bottom:10px}
.legal-body{font-size:13.5px;color:#6b7280;line-height:1.85}
.legal-footer-nav{display:flex;gap:16px;margin-top:48px;padding-top:24px;border-top:1px solid rgba(255,255,255,.06)}
.legal-sibling-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;text-decoration:none;transition:color .18s}
.legal-sibling-link:hover{color:#c8a96e}
`;

