"use client";
// src/components/layout/Header.tsx

import { useGensiyoUser } from "@/lib/auth/useGensiyoId";
// 唯一改动：import useRouter，封装 handleSetLang，在切换语言后调用 router.refresh()
// 其余代码完全不变

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation"; // ← 加了 useRouter
import { useLang } from "@/lib/lang/clientLang";
import { Lang, LANGS, LANG_LABELS } from "@/lib/lang";
import { PRIMARY_NAV, TAGLINE, ARCH_LAYERS, AUTH_LABELS, NavItem } from "@/lib/navigation/navData";

// ─── Architecture Panel ───────────────────────────────────────────────────────

function ArchPanel({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const layers = ARCH_LAYERS[lang];
  const desc: Record<Lang, string> = {
    en: "GENSIYO is a cognitive infrastructure for thinking, decision, and capability growth.",
    de: "GENSIYO ist eine kognitive Infrastruktur für Denken, Entscheidung und Fähigkeitswachstum.",
    zh: "GENSIYO 是一个用于思考、决策与能力成长的认知基础设施。",
  };
  const archLabel: Record<Lang, string> = { en: "Architecture Map", de: "Architektur-Karte", zh: "架构图" };
  return (
    <div className="gsy-arch-panel">
      <div className="gsy-arch-head">
        <div>
          <span className="gsy-arch-brand">GENSIYO</span>
          <span className="gsy-arch-sub">{TAGLINE[lang]}</span>
        </div>
        <button className="gsy-arch-close" onClick={onClose}>✕</button>
      </div>
      <p className="gsy-arch-desc">{desc[lang]}</p>
      <div className="gsy-arch-section-label">{archLabel[lang]}</div>
      <div className="gsy-arch-stack">
        {layers.map((layer, i) => (
          <div key={i} className="gsy-arch-row" style={{ "--ri": i } as React.CSSProperties}>
            <span className="gsy-arch-row-name">{layer.name}</span>
            <div className="gsy-arch-row-items">
              {layer.items.map((item, j) => <span key={j} className="gsy-arch-chip">{item}</span>)}
            </div>
            {i < layers.length - 1 && <span className="gsy-arch-down">↓</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Dropdown Nav Item ────────────────────────────────────────────────────────

function NavDrop({ item, lang, pathname }: { item: NavItem; lang: Lang; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

  if (!item.children) {
    return (
      <Link href={item.href} className={`gsy-nav-link${isActive ? " gsy-nav-active" : ""}`}>
        {item.label[lang]}
        {item.badge && <span className="gsy-nav-badge">{item.badge[lang]}</span>}
      </Link>
    );
  }

  return (
    <div ref={ref} className="gsy-dd-wrap">
      <button
        className={`gsy-nav-link${isActive ? " gsy-nav-active" : ""}${open ? " gsy-nav-open" : ""}`}
        onClick={() => setOpen(v => !v)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {item.label[lang]}
        <svg width="9" height="5" viewBox="0 0 9 5" fill="none" style={{ marginLeft: 3, transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}>
          <path d="M1 1l3.5 3L8 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
      </button>
      {open && (
        <div className="gsy-dd">
          {item.children.map(child => (
            <Link
              key={child.href}
              href={child.href}
              className={`gsy-dd-item${pathname === child.href ? " active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {child.label[lang]}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Mobile Drawer ────────────────────────────────────────────────────────────

function Drawer({ open, lang, setLang, pathname, onClose }: {
  open: boolean; lang: Lang; setLang: (l: Lang) => void;
  pathname: string; onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const auth = AUTH_LABELS[lang];
  return (
    <>
      <div className={`gsy-overlay${open ? " open" : ""}`} onClick={onClose} />
      <nav className={`gsy-drawer${open ? " open" : ""}`} aria-label="Mobile navigation">
        <div className="gsy-drawer-top">
          <Link href="/" className="gsy-drawer-brand" onClick={onClose}>GENSIYO</Link>
          <button className="gsy-drawer-close" onClick={onClose} aria-label="Close menu">✕</button>
        </div>

        <ul className="gsy-drawer-list">
          {PRIMARY_NAV.map(item => (
            <li key={item.href}>
              {item.children ? (
                <>
                  <button
                    className={`gsy-drawer-link gsy-drawer-parent${pathname.startsWith(item.href) ? " active" : ""}`}
                    onClick={() => setExpanded(expanded === item.href ? null : item.href)}
                  >
                    {item.label[lang]}
                    <svg width="9" height="5" viewBox="0 0 9 5" fill="none" style={{ marginLeft: "auto", transform: expanded === item.href ? "rotate(180deg)" : "none", transition: "transform .2s" }}>
                      <path d="M1 1l3.5 3L8 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                    </svg>
                  </button>
                  {expanded === item.href && (
                    <ul className="gsy-drawer-children">
                      {item.children.map(child => (
                        <li key={child.href}>
                          <Link href={child.href} className={`gsy-drawer-child${pathname === child.href ? " active" : ""}`} onClick={onClose}>
                            {child.label[lang]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link href={item.href} className={`gsy-drawer-link${pathname === item.href ? " active" : ""}`} onClick={onClose}>
                  {item.label[lang]}
                  {item.badge && <span className="gsy-nav-badge" style={{ marginLeft: 8 }}>{item.badge[lang]}</span>}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="gsy-drawer-lang">
          {LANGS.map(l => (
            <button key={l} className={`gsy-lang-pill${lang === l ? " active" : ""}`} onClick={() => { setLang(l); onClose(); }}>
              {LANG_LABELS[l]}
            </button>
          ))}
        </div>

        <div className="gsy-drawer-auth">
          <Link href="/anmelden" className="gsy-btn-ghost-sm" onClick={onClose}>{auth.login}</Link>
          <Link href="/gen-invest/irm/irm-09" className="gsy-btn-fill-sm"  onClick={onClose}>{auth.signup}</Link>
        </div>
      </nav>
    </>
  );
}

// ─── Header (export) ──────────────────────────────────────────────────────────

export default function Header() {
  const { lang, setLang }           = useLang();
  const gensiyoUser = useGensiyoUser();
  const gensiyoId = gensiyoUser?.gensiyoId ?? "";
  const userRole  = gensiyoUser?.role ?? "";
  const pathname                    = usePathname();
  const router                      = useRouter(); // ← 加了这一行
  const [scrolled, setScrolled]     = useState(false);
  const [archOpen, setArchOpen]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const archRef = useRef<HTMLDivElement>(null);
  const auth    = AUTH_LABELS[lang];

  // ✅ 封装语言切换：更新 context + 刷新服务端组件（如 learn 页面）
  const handleSetLang = (l: Lang) => {
    setLang(l);
    router.refresh();
  };

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (archRef.current && !archRef.current.contains(e.target as Node)) setArchOpen(false);
    };
    if (archOpen) document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [archOpen]);

  const archBtnTitle: Record<Lang, string> = { en: "Architecture", de: "Architektur", zh: "架构图" };

  return (
    <>
      <header className={`gsy-header${scrolled ? " scrolled" : ""}`}>
        <div className="gsy-header-inner">

          {/* Logo */}
          <Link href="/" className="gsy-logo">
            <span className="gsy-logo-mark">
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                <polygon points="11,1 21,6 21,16 11,21 1,16 1,6" stroke="#a78bfa" strokeWidth="1.5" fill="none"/>
                <polygon points="11,5 17,8.5 17,13.5 11,17 5,13.5 5,8.5" stroke="#a78bfa" strokeWidth="1" fill="rgba(139,92,246,0.12)"/>
                <circle cx="11" cy="11" r="2" fill="#a78bfa"/>
              </svg>
            </span>
            <div>
              <div className="gsy-logo-name">GENSIYO</div>
              <div className="gsy-logo-tag">{TAGLINE[lang]}</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="gsy-main-nav" aria-label="Primary">
            {PRIMARY_NAV.map(item => (
              <NavDrop key={item.href} item={item} lang={lang} pathname={pathname} />
            ))}
            <div ref={archRef} style={{ position: "relative" }}>
              <button
                className={`gsy-arch-btn${archOpen ? " active" : ""}`}
                onClick={() => setArchOpen(v => !v)}
                title={archBtnTitle[lang]}
                aria-label={archBtnTitle[lang]}
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.4"/>
                  <path d="M7 6.3V10M7 4.2V4.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
              {archOpen && <ArchPanel lang={lang} onClose={() => setArchOpen(false)} />}
            </div>
          </nav>

          {/* Right controls */}
          <div className="gsy-header-right">
            {gensiyoId && (
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:"11px",letterSpacing:".08em",
                color: userRole==="org" ? "#60a5fa" : "#a78bfa",
                background: userRole==="org" ? "rgba(59,130,246,.1)" : "rgba(139,92,246,.1)",
                border: `1px solid ${userRole==="org" ? "rgba(59,130,246,.3)" : "rgba(139,92,246,.3)"}`,
                padding:"3px 10px",borderRadius:"100px",fontWeight:700}}>
                {gensiyoId}
              </div>
            )}
            <div className="gsy-lang-dropdown" style={{ position: "relative" }}>
              <button
                className="gsy-lang-pill active"
                onClick={() => setLangOpen(v => !v)}
                style={{ display: "flex", alignItems: "center", gap: 4 }}
              >
                🌐 {LANG_LABELS[lang]}
              </button>
              {langOpen && (
                <div style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, background: "#111118", border: "1px solid #1a1a22", borderRadius: 8, overflow: "hidden", zIndex: 200, minWidth: 90 }}>
                  {LANGS.map(l => (
                    <button
                      key={l}
                      onClick={() => { handleSetLang(l); setLangOpen(false); }}
                      style={{ display: "block", width: "100%", padding: "8px 14px", background: lang === l ? "rgba(200,169,110,.1)" : "transparent", color: lang === l ? "#c8a96e" : "#9ca3af", fontFamily: "'DM Mono', monospace", fontSize: 12, border: "none", cursor: "pointer", textAlign: "left" }}
                    >
                      {LANG_LABELS[l]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="gsy-hdivider" />
            <Link href="/anmelden" className="gsy-btn-ghost">{auth.login}</Link>
            <button className="gsy-hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <span /><span /><span />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile drawer 也用 handleSetLang */}
      <Drawer
        open={mobileOpen}
        lang={lang}
        setLang={handleSetLang} // ← 改为 handleSetLang
        pathname={pathname}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}

