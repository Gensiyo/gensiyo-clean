// src/lib/navigation/navData.ts

import { Lang } from "@/lib/lang";

export interface NavItem {
  href: string;
  label: Record<Lang, string>;
  badge?: Record<Lang, string>;
  children?: NavItem[];
}

export interface FooterSection {
  title: Record<Lang, string>;
  links: { href: string; label: Record<Lang, string> }[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    href: "/mirror",
    label: { en: "Mirror", de: "Spiegel", zh: "镜像" },
    children: [
      { href: "/mirror",             label: { en: "Self-Assessment",  de: "Selbstbewertung", zh: "自我评估" } },
      { href: "/mirror/irm-02/check",label: { en: "IRM-02 Check",    de: "IRM-02 Prüfung",  zh: "IRM-02 检测" } },
    ],
  },
  {
    href: "/method",
    label: { en: "Insights", de: "Einblicke", zh: "洞察" },
    children: [
      { href: "/thinking", label: { en: "Thinking Methods", de: "Denkmethoden", zh: "思维方法" } },
      { href: "/method/cod-5", label: { en: "COD-5 Framework", de: "COD-5 Framework", zh: "COD-5 框架" } },
    ],
  },
  {
    href: "/sandbox",
    label: { en: "Sandbox", de: "Sandbox", zh: "沙盘" },
    children: [
      { href: "/sandbox/status", label: { en: "Capability Status", de: "Fähigkeitsstatus", zh: "能力状态" } },
      { href: "/sandbox/homework/first-principles-urban-congestion", label: { en: "Start Challenge", de: "Challenge starten", zh: "开始挑战" } },
    ],
  },
  {
    href: "/cockpit",
    label: { en: "Decision", de: "Entscheidung", zh: "决策" },
    children: [
      { href: "/mirror",        label: { en: "Mirror",             de: "Mirror",              zh: "Mirror · 认知状态" } },
      { href: "/sandbox",       label: { en: "Sandbox",            de: "Sandbox",             zh: "Sandbox · 能力校准" } },
      { href: "/cockpit",       label: { en: "Cockpit",            de: "Cockpit",             zh: "Cockpit · 系统信号" } },
      { href: "/cockpit/org",   label: { en: "Meso — Organization",de: "Meso — Organisation", zh: "Meso — 组织" } },
      { href: "/cockpit/macro", label: { en: "Macro — System",     de: "Makro — System",      zh: "Macro — 系统" } },
      { href: "/adjustment",    label: { en: "Adjustment Engine",  de: "Adjustment Engine",   zh: "Adjustment Engine" } },
      { href: "/gen-invest/irm/irm-09", label: { en: "Your Decision Analysis", de: "Ihre Entscheidungsanalyse", zh: "您的决策分析" } },
    ],
  },
  {
    href: "/gen-invest",
    label: { en: "Invest", de: "Invest", zh: "决策基础设施" },
    children: [
      { href: "/gen-invest/micro",  label: { en: "Micro",  de: "Mikro",  zh: "微观层" } },
      { href: "/gen-invest/meso",   label: { en: "Meso",   de: "Meso",   zh: "中观层" } },
      { href: "/gen-invest/macro",  label: { en: "Macro",  de: "Makro",  zh: "宏观层" } },
      { href: "/gen-invest/macro/decision", label: { en: "Macro Decision OS", de: "Makro Decision OS", zh: "宏观决策 OS" } },
      { href: "/gen-invest/omega",  label: { en: "Omega",  de: "Omega",  zh: "Omega" } },
      { href: "/gen-invest/mu",     label: { en: "Mu",     de: "Mu",     zh: "Mu" } },
    ],
  },
  {
    href: "/organizations",
    label: { en: "Orgs", de: "Orgs", zh: "组织" },
    children: [
      { href: "/organizations/quick-scan",  label: { en: "Quick Scan",  de: "Schnellscan",  zh: "快速扫描" } },
      { href: "/organizations/workshop",    label: { en: "Workshop",    de: "Workshop",     zh: "工作坊" } },
      { href: "/organizations/sandbox",     label: { en: "Org Sandbox", de: "Org-Sandbox",  zh: "组织沙盒" } },
    ],
  },
  {
    href: "/applications",
    label: { en: "Apps", de: "Apps", zh: "应用项目" },
    children: [
      { href: "/applications", label: { en: "All Applications", de: "Alle Anwendungen", zh: "所有应用" } },
      { href: "/connect",      label: { en: "Connect · Lab",    de: "Connect · Labor",  zh: "认知协同实验室" } },
    ],
  },
  {
    href: "/market",
    label: { en: "Market", de: "Markt", zh: "市场" },

  },
];

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: { en: "Platform", de: "Plattform", zh: "平台模块" },
    links: [
      { href: "/mirror",           label: { en: "Mirror",   de: "Spiegel",  zh: "镜像评估" } },
      { href: "/thinking",  label: { en: "Thinking", de: "Denken",   zh: "思维方法" } },
      { href: "/sandbox",  label: { en: "Sandbox",  de: "Sandbox",  zh: "沙盘练习" } },
      { href: "/cockpit",     label: { en: "Micro Cockpit", de: "Mikro Cockpit", zh: "Micro 驾驶舱" } },
      { href: "/cockpit/org",  label: { en: "Meso Cockpit",  de: "Meso Cockpit",  zh: "Meso 驾驶舱" } },
      { href: "/cockpit/macro",label: { en: "Macro Cockpit", de: "Makro Cockpit", zh: "Macro 驾驶舱" } },
    ],
  },
  {
    title: { en: "Decision Tools", de: "Entscheidungstools", zh: "决策工具" },
    links: [
      { href: "/gen-invest",        label: { en: "Gen-Invest",   de: "Gen-Invest",   zh: "Gen-Invest" } },
      { href: "/gen-invest/micro",  label: { en: "Micro Layer",  de: "Mikro-Ebene",  zh: "微观层" } },
      { href: "/gen-invest/meso",   label: { en: "Meso Layer",   de: "Meso-Ebene",   zh: "中观层" } },
      { href: "/gen-invest/macro",  label: { en: "Macro Layer",  de: "Makro-Ebene",  zh: "宏观层" } },
    ],
  },
  {
    title: { en: "Organizations", de: "Organisationen", zh: "组织服务" },
    links: [
      { href: "/organizations",             label: { en: "Overview",    de: "Übersicht",   zh: "概览" } },
      { href: "/organizations/quick-scan",  label: { en: "Quick Scan",  de: "Schnellscan", zh: "快速扫描" } },
      { href: "/organizations/workshop",    label: { en: "Workshop",    de: "Workshop",    zh: "工作坊" } },
      { href: "/organizations/sandbox",     label: { en: "Org Sandbox", de: "Org-Sandbox", zh: "组织沙盘" } },
    ],
  },
  {
    title: { en: "Company", de: "Unternehmen", zh: "关于" },
    links: [
      { href: "/about",        label: { en: "About",        de: "Über uns",    zh: "关于我们" } },
      { href: "/pricing",      label: { en: "Pricing",      de: "Preise",      zh: "定价" } },
      { href: "/learn",        label: { en: "Learn",        de: "Lernen",      zh: "学习中心" } },
      { href: "/method",       label: { en: "Method",       de: "Method",      zh: "方法论" } },
      { href: "/connect",      label: { en: "Connect",      de: "Connect",     zh: "认知协同实验室" } },
      { href: "/applications", label: { en: "Applications", de: "Anwendungen", zh: "应用项目" } },
    ],
  },
];

export const TAGLINE: Record<Lang, string> = {
  en: "Cognitive Infrastructure Platform",
  de: "Kognitive Infrastruktur-Plattform",
  zh: "认知基础设施平台",
};

export const FOOTER_DESC: Record<Lang, string> = {
  en: "GENSIYO is a cognitive infrastructure for thinking, decision, and capability growth.",
  de: "GENSIYO ist eine kognitive Infrastruktur für Denken, Entscheidung und Fähigkeitswachstum.",
  zh: "GENSIYO 是一个用于思考、决策与能力成长的认知基础设施。",
};

export const ARCH_LAYERS: Record<Lang, { name: string; items: string[] }[]> = {
  en: [
    { name: "Entry",     items: ["Mirror", "Insights"] },
    { name: "Practice",  items: ["Sandbox Challenges"] },
    { name: "Engine",    items: ["9-D Capability Vector", "Scoring Engine"] },
    { name: "Cockpit",   items: ["Radar · Meter · Signals"] },
    { name: "Decision",  items: ["Gen-Invest", "IRM Framework"] },
    { name: "Org Layer", items: ["Org IRM · Workshops"] },
    { name: "Network",   items: ["Connect · Market"] },
  ],
  de: [
    { name: "Einstieg",   items: ["Spiegel", "Einblicke"] },
    { name: "Praxis",     items: ["Sandbox-Aufgaben"] },
    { name: "Engine",     items: ["9-D Fähigkeitsvektor", "Bewertungs-Engine"] },
    { name: "Cockpit",    items: ["Radar · Meter · Signale"] },
    { name: "Entscheid.", items: ["Gen-Invest", "IRM-Framework"] },
    { name: "Org-Ebene",  items: ["Org-IRM · Workshops"] },
    { name: "Netzwerk",   items: ["Verbinden · Markt"] },
  ],
  zh: [
    { name: "入口层", items: ["镜像自评", "洞察方法"] },
    { name: "实践层", items: ["沙盘挑战"] },
    { name: "引擎层", items: ["9维能力向量", "评分引擎"] },
    { name: "驾驶舱", items: ["雷达 · 仪表 · 信号"] },
    { name: "决策层", items: ["Gen-Invest", "IRM 框架"] },
    { name: "组织层", items: ["组织IRM · 工作坊"] },
    { name: "网络层", items: ["连接 · 市场"] },
  ],
};

export const AUTH_LABELS: Record<Lang, { login: string; signup: string; logout: string }> = {
  en: { login: "Sign In", signup: "Your Decision Analysis", logout: "Sign Out" },
  de: { login: "Anmelden", signup: "Ihre Entscheidungsanalyse",   logout: "Abmelden" },
  zh: { login: "登录",     signup: "您的决策分析",    logout: "退出" },
};

