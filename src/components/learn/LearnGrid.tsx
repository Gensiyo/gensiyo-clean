"use client";
// src/components/learn/LearnGrid.tsx

import { useState } from "react";
import Link from "next/link";

type Lang = "en" | "de" | "zh";
type Category = "thinking" | "method" | "irm" | "geninvest";

export interface Article {
  id: string;
  category: Category;
  href: string;
  color: string;
  title: Record<Lang, string>;
  desc:  Record<Lang, string>;
  tag:   Record<Lang, string>;
}

interface Props {
  lang: Lang;
  articles: Article[];
}

const UI = {
  en: { all: "All", readMore: "Read →", cats: { thinking:"Thinking", method:"Method", irm:"IRM Framework", geninvest:"Gen-Invest" } },
  de: { all: "Alle", readMore: "Lesen →", cats: { thinking:"Denken", method:"Methode", irm:"IRM-Framework", geninvest:"Gen-Invest" } },
  zh: { all: "全部", readMore: "阅读 →", cats: { thinking:"思维", method:"方法论", irm:"IRM 框架", geninvest:"Gen-Invest" } },
};

const CAT_ORDER: Category[] = ["thinking", "method", "irm", "geninvest"];
const CAT_COLORS: Record<Category, string> = {
  thinking: "#a78bfa", method: "#34d399", irm: "#60a5fa", geninvest: "#f59e0b",
};

export default function LearnGrid({ lang, articles }: Props) {
  const [active, setActive] = useState<Category | "all">("all");
  const ui = UI[lang];

  const filtered = active === "all" ? articles : articles.filter(a => a.category === active);
  const grouped = CAT_ORDER.reduce((acc, cat) => {
    acc[cat] = filtered.filter(a => a.category === cat);
    return acc;
  }, {} as Record<Category, Article[]>);

  return (
    <>
      {/* Filter tabs */}
      <div className="lc-filters">
        <button className={`lc-filter${active==="all"?" on":""}`} onClick={() => setActive("all")}>
          {ui.all}<span className="lc-filter-count">{articles.length}</span>
        </button>
        {CAT_ORDER.map(cat => (
          <button key={cat}
            className={`lc-filter${active===cat?" on":""}`}
            style={active===cat ? { borderColor:CAT_COLORS[cat], color:CAT_COLORS[cat], background:`${CAT_COLORS[cat]}14` } : {}}
            onClick={() => setActive(cat)}>
            {ui.cats[cat]}<span className="lc-filter-count">{articles.filter(a=>a.category===cat).length}</span>
          </button>
        ))}
      </div>

      {/* Card sections */}
      <div className="lc-body">
        {CAT_ORDER.filter(cat => grouped[cat].length > 0).map(cat => (
          <section key={cat} className="lc-section">
            <div className="lc-section-header">
              <div className="lc-section-dot" style={{ background:CAT_COLORS[cat] }}/>
              <h2 className="lc-section-title" style={{ color:CAT_COLORS[cat] }}>{ui.cats[cat]}</h2>
              <span className="lc-section-count">{grouped[cat].length}</span>
            </div>
            <div className="lc-grid">
              {grouped[cat].map(article => (
                <Link key={article.id} href={article.href} className="lc-card"
                  style={{ "--ac": article.color } as React.CSSProperties}>
                  <div className="lc-card-top-line"/>
                  <div className="lc-card-id">{article.id}</div>
                  <div className="lc-card-tag">{article.tag[lang]}</div>
                  <h3 className="lc-card-title">{article.title[lang]}</h3>
                  <p className="lc-card-desc">{article.desc[lang]}</p>
                  <span className="lc-card-cta" style={{ color:article.color }}>{ui.readMore}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}


