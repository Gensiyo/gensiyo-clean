// app/terms/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← GENSIYO", badge: "法律文件", title: "服务条款", updated: "最后更新：2025年1月",
    sections: [
      { heading: "接受条款", body: "使用 GENSIYO 平台即表示您同意本服务条款。如您不同意，请停止使用本平台。" },
      { heading: "服务描述", body: "GENSIYO 是一个认知基础设施平台，提供决策分析工具、能力评估和学习资源。平台功能可能随时更新或调整。" },
      { heading: "账户责任", body: "您负责维护账户安全，包括密码保密。您对使用您账户进行的所有活动负责。请不要与他人共享账户。" },
      { heading: "可接受使用", body: "您同意不会将平台用于任何非法目的，不会试图破坏平台安全，不会干扰其他用户的使用体验，不会抓取或批量下载平台内容。" },
      { heading: "知识产权", body: "GENSIYO 平台上的所有内容，包括框架、方法论、工具设计，均受版权保护。您可以将平台工具用于个人决策，但不得以商业目的复制或分发平台内容。" },
      { heading: "责任限制", body: "GENSIYO 提供的是决策支持工具，不构成法律、财务或医疗建议。最终决策责任由用户承担。平台不对因使用工具产生的任何直接或间接损失负责。" },
      { heading: "服务变更", body: "我们保留随时修改或终止服务的权利，并会提前通知用户。重大变更将通过邮件或平台通知告知。" },
      { heading: "适用法律", body: "本条款受德国法律管辖。任何争议应在德国法院解决。" },
    ],
  },
  en: {
    back: "← GENSIYO", badge: "Legal", title: "Terms of Service", updated: "Last updated: January 2025",
    sections: [
      { heading: "Acceptance of terms", body: "By using the GENSIYO platform, you agree to these Terms of Service. If you do not agree, please discontinue use of the platform." },
      { heading: "Service description", body: "GENSIYO is a cognitive infrastructure platform providing decision analysis tools, capability assessment, and learning resources. Platform features may be updated or modified at any time." },
      { heading: "Account responsibility", body: "You are responsible for maintaining account security, including keeping your password confidential. You are responsible for all activities conducted through your account. Do not share your account with others." },
      { heading: "Acceptable use", body: "You agree not to use the platform for any unlawful purpose, attempt to compromise platform security, interfere with other users' experience, or scrape or bulk-download platform content." },
      { heading: "Intellectual property", body: "All content on the GENSIYO platform — including frameworks, methodologies, and tool designs — is protected by copyright. You may use platform tools for personal decision-making, but may not reproduce or distribute platform content for commercial purposes." },
      { heading: "Limitation of liability", body: "GENSIYO provides decision support tools and does not constitute legal, financial, or medical advice. Users bear final responsibility for their decisions. The platform is not liable for any direct or indirect losses arising from use of its tools." },
      { heading: "Service changes", body: "We reserve the right to modify or discontinue services at any time with prior notice to users. Significant changes will be communicated by email or platform notification." },
      { heading: "Governing law", body: "These terms are governed by German law. Any disputes shall be resolved in German courts." },
    ],
  },
  de: {
    back: "← GENSIYO", badge: "Rechtliches", title: "Nutzungsbedingungen", updated: "Zuletzt aktualisiert: Januar 2025",
    sections: [
      { heading: "Annahme der Bedingungen", body: "Durch die Nutzung der GENSIYO-Plattform stimmen Sie diesen Nutzungsbedingungen zu. Wenn Sie nicht zustimmen, beenden Sie bitte die Nutzung der Plattform." },
      { heading: "Leistungsbeschreibung", body: "GENSIYO ist eine kognitive Infrastrukturplattform, die Entscheidungsanalysetools, Fähigkeitsbewertung und Lernressourcen bereitstellt. Plattformfunktionen können jederzeit aktualisiert oder geändert werden." },
      { heading: "Kontoverantwortung", body: "Sie sind für die Sicherheit Ihres Kontos verantwortlich, einschließlich der Geheimhaltung Ihres Passworts. Sie sind für alle über Ihr Konto durchgeführten Aktivitäten verantwortlich. Teilen Sie Ihr Konto nicht mit anderen." },
      { heading: "Zulässige Nutzung", body: "Sie verpflichten sich, die Plattform nicht für rechtswidrige Zwecke zu nutzen, die Plattformsicherheit nicht zu gefährden, die Erfahrung anderer Nutzer nicht zu beeinträchtigen und keine Inhalte zu scrapen oder massenhaft herunterzuladen." },
      { heading: "Geistiges Eigentum", body: "Alle Inhalte auf der GENSIYO-Plattform — einschließlich Frameworks, Methoden und Tool-Designs — sind urheberrechtlich geschützt. Sie dürfen Plattform-Tools für persönliche Entscheidungen verwenden, dürfen Plattforminhalte jedoch nicht zu kommerziellen Zwecken vervielfältigen oder verbreiten." },
      { heading: "Haftungsbeschränkung", body: "GENSIYO stellt Entscheidungsunterstützungstools bereit und stellt keine Rechts-, Finanz- oder Medizinberatung dar. Die endgültige Entscheidungsverantwortung liegt beim Nutzer. Die Plattform haftet nicht für direkte oder indirekte Verluste aus der Nutzung ihrer Tools." },
      { heading: "Leistungsänderungen", body: "Wir behalten uns das Recht vor, Dienste jederzeit mit vorheriger Benachrichtigung der Nutzer zu ändern oder einzustellen. Wesentliche Änderungen werden per E-Mail oder Plattformbenachrichtigung mitgeteilt." },
      { heading: "Anwendbares Recht", body: "Diese Bedingungen unterliegen deutschem Recht. Streitigkeiten sind vor deutschen Gerichten zu klären." },
    ],
  },
};

export default async function TermsPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        .legal-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
        .legal-inner{max-width:680px;margin:0 auto}
        .legal-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
        .legal-back:hover{color:#f0f0f8}
        .legal-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
        .legal-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,48px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:10px}
        .legal-updated{font-size:12px;color:#4b5563;margin-bottom:48px}
        .legal-sections{display:flex;flex-direction:column;gap:0}
        .legal-section{padding:24px 0;border-bottom:1px solid rgba(255,255,255,.06)}
        .legal-section:first-child{border-top:1px solid rgba(255,255,255,.06)}
        .legal-heading{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;letter-spacing:.04em;color:#d1d5db;margin-bottom:10px}
        .legal-body{font-size:13.5px;color:#6b7280;line-height:1.85}
        .legal-footer-nav{display:flex;gap:16px;margin-top:48px;padding-top:24px;border-top:1px solid rgba(255,255,255,.06)}
        .legal-sibling-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;text-decoration:none;transition:color .18s}
        .legal-sibling-link:hover{color:#c8a96e}
      `}</style>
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
          <Link href="/privacy" className="legal-sibling-link">{lang === "zh" ? "← 隐私政策" : lang === "de" ? "← Datenschutz" : "← Privacy"}</Link>
          <Link href="/imprint" className="legal-sibling-link">{lang === "zh" ? "版权信息 →" : lang === "de" ? "Impressum →" : "Imprint →"}</Link>
        </div>
      </div></div>
    </>
  );
}


