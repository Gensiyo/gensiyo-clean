"use client";
// src/components/layout/Footer.tsx

import React from "react";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { Lang } from "@/lib/lang";
import { FOOTER_SECTIONS, FOOTER_DESC, TAGLINE } from "@/lib/navigation/navData";

const COPYRIGHT: Record<Lang, string> = {
  en: "All rights reserved.",
  de: "Alle Rechte vorbehalten.",
  zh: "保留所有权利。",
};

const LEGAL_LINKS = [
  { href: "/privacy", label: { en: "Privacy", de: "Datenschutz", zh: "隐私政策" } },
  { href: "/terms",   label: { en: "Terms",   de: "AGB",         zh: "服务条款" } },
  { href: "/imprint", label: { en: "Imprint", de: "Impressum",   zh: "版权信息" } },
] as const;

export default function Footer() {
  const { lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="gsy-footer">
      <div className="gsy-footer-inner">

        {/* Brand column */}
        <div className="gsy-footer-brand-col">
          <Link href="/" className="gsy-footer-logo">
            <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
              <polygon points="11,1 21,6 21,16 11,21 1,16 1,6" stroke="#a78bfa" strokeWidth="1.5" fill="none"/>
              <polygon points="11,5 17,8.5 17,13.5 11,17 5,13.5 5,8.5" stroke="#a78bfa" strokeWidth="1" fill="rgba(139,92,246,0.12)"/>
              <circle cx="11" cy="11" r="2" fill="#a78bfa"/>
            </svg>
            <span className="gsy-footer-logo-name">GENSIYO</span>
          </Link>
          <p className="gsy-footer-tagline">{TAGLINE[lang]}</p>
          <p className="gsy-footer-desc">{FOOTER_DESC[lang]}</p>
        </div>

        {/* Link sections */}
        {FOOTER_SECTIONS.map((section) => (
          <div key={section.title.en} className="gsy-footer-section">
            <h3 className="gsy-footer-section-title">{section.title[lang]}</h3>
            <ul className="gsy-footer-links">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="gsy-footer-link">
                    {link.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

      </div>

      {/* Bottom bar */}
      <div className="gsy-footer-bottom">
        <span className="gsy-footer-copy">
          © {year} GENSIYO. {COPYRIGHT[lang]}
        </span>
        <div className="gsy-footer-legal">
          {LEGAL_LINKS.map((l, i) => (
            <React.Fragment key={l.href}>
              {i > 0 && <span className="gsy-footer-legal-sep">·</span>}
              <Link href={l.href} className="gsy-footer-legal-link">{l.label[lang]}</Link>
            </React.Fragment>
          ))}
        </div>
      </div>
    </footer>
  );
}

