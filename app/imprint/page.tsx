// app/imprint/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← GENSIYO", badge: "法律文件", title: "版权信息",
    sections: [
      { heading: "信息提供方", body: "GENSIYO\n[地址待定]\n德国" },
      { heading: "联系方式", body: "电子邮件：hello@gensiyo.com" },
      { heading: "内容责任", body: "本网站内容由 GENSIYO 负责。如发现任何内容问题，请通过上方联系方式告知我们。" },
      { heading: "外部链接", body: "本网站可能包含指向第三方网站的链接。我们对这些外部网站的内容不承担责任。" },
    ],
  },
  en: {
    back: "← GENSIYO", badge: "Legal", title: "Imprint",
    sections: [
      { heading: "Information provider", body: "GENSIYO\n[Address to be added]\nGermany" },
      { heading: "Contact", body: "Email: hello@gensiyo.com" },
      { heading: "Content responsibility", body: "The content of this website is the responsibility of GENSIYO. If you identify any content issues, please notify us using the contact details above." },
      { heading: "External links", body: "This website may contain links to third-party websites. We accept no responsibility for the content of those external sites." },
    ],
  },
  de: {
    back: "← GENSIYO", badge: "Rechtliches", title: "Impressum",
    sections: [
      { heading: "Angaben gemäß § 5 TMG", body: "GENSIYO\n[Adresse folgt]\nDeutschland" },
      { heading: "Kontakt", body: "E-Mail: hello@gensiyo.com" },
      { heading: "Inhaltliche Verantwortung", body: "Für den Inhalt dieser Website ist GENSIYO verantwortlich. Sollten Sie inhaltliche Probleme feststellen, teilen Sie uns dies bitte über die oben genannten Kontaktdaten mit." },
      { heading: "Externe Links", body: "Diese Website kann Links zu Websites Dritter enthalten. Wir übernehmen keine Verantwortung für den Inhalt dieser externen Seiten." },
    ],
  },
};

export default async function ImprintPage() {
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
        .legal-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,48px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:48px}
        .legal-sections{display:flex;flex-direction:column;gap:0}
        .legal-section{padding:24px 0;border-bottom:1px solid rgba(255,255,255,.06)}
        .legal-section:first-child{border-top:1px solid rgba(255,255,255,.06)}
        .legal-heading{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;letter-spacing:.04em;color:#d1d5db;margin-bottom:10px}
        .legal-body{font-size:13.5px;color:#6b7280;line-height:1.85;white-space:pre-line}
        .legal-footer-nav{display:flex;gap:16px;margin-top:48px;padding-top:24px;border-top:1px solid rgba(255,255,255,.06)}
        .legal-sibling-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;text-decoration:none;transition:color .18s}
        .legal-sibling-link:hover{color:#c8a96e}
      `}</style>
      <div className="legal-root"><div className="legal-inner">
        <Link href="/" className="legal-back">{t.back}</Link>
        <div className="legal-badge">{t.badge}</div>
        <h1 className="legal-title">{t.title}</h1>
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
          <Link href="/terms" className="legal-sibling-link">{lang === "zh" ? "← 服务条款" : lang === "de" ? "← AGB" : "← Terms"}</Link>
        </div>
      </div></div>
    </>
  );
}


