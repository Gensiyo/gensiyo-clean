// src/components/common/Navigations.tsx
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import ThemeToggle from '@/components/common/ThemeToggle';

type DropdownItem = {
  label: string;
  href: string;
  desc?: string;
  icon?: string;
  badge?: string;
};

type NavItem = {
  label: string;
  href: string;
  dropdown?: DropdownItem[];
};

interface NavigationsProps {
  showAuth?: boolean;
}

export default function Navigations({ showAuth = false }: NavigationsProps) {
  const { t } = useTranslation("common");
  const router = useRouter();

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // ----- MAIN NAVIGATION CONFIG -----
  const primary: NavItem[] = [
    { label: t("nav.primary.0.label", "Home"), href: "/" },
    { label: t("nav.primary.1.label", "About"), href: "/about" },
    {
      label: t("nav.primary.2.label", "Mirror"),
      href: "/mirror",
      dropdown: [
        {
          label: t("nav.dropdown.mirror.alpha.label", "Alpha"),
          href: "/mirror/alpha",
          icon: "🪞",
          badge: "Free",
          desc: t("nav.dropdown.mirror.alpha.desc", "Entry-level self-test"),
        },
        {
          label: t("nav.dropdown.mirror.beta.label", "Beta"),
          href: "/mirror/beta",
          icon: "🎯",
          badge: "Starter",
          desc: t("nav.dropdown.mirror.beta.desc", "Metacognitive daily training"),
        },
        {
          label: t("nav.dropdown.mirror.pro.label", "Pro"),
          href: "/mirror/pro",
          icon: "🤝",
          badge: "Core",
          desc: t("nav.dropdown.mirror.pro.desc", "AI coach for individuals/teams"),
        },
        {
          label: t("nav.dropdown.mirror.enterprise.label", "Enterprise"),
          href: "/mirror/enterprise",
          icon: "🏢",
          badge: "SLA",
          desc: t("nav.dropdown.mirror.enterprise.desc", "Org intelligence, compliance/private"),
        },
      ],
    },
    {
      label: t("nav.primary.3.label", "Learn"),
      href: "/learn",
      dropdown: [
        {
          label: t("nav.dropdown.learn.school.label", "School"),
          href: "/learn/school",
          icon: "🎓",
          desc: t("nav.dropdown.learn.school.desc", "Structured courses and paths"),
        },
        {
          label: t("nav.dropdown.learn.creator.label", "Creator"),
          href: "/learn/creator",
          icon: "✨",
          desc: t("nav.dropdown.learn.creator.desc", "Create and share cognitive content"),
        },
      ],
    },
    {
      label: t("nav.primary.4.label", "Connect"),
      href: "/connect",
      dropdown: [
        {
          label: t("nav.dropdown.connect.sparks.label", "Sparks"),
          href: "/connect/sparks",
          icon: "⚡",
          desc: t("nav.dropdown.connect.sparks.desc", "Open community sparks"),
        },
        {
          label: t("nav.dropdown.connect.mylab.label", "MyLab"),
          href: "/connect/mylab",
          icon: "🧪",
          desc: t("nav.dropdown.connect.mylab.desc", "Personal/Team private lab"),
        },
        {
          label: t("nav.dropdown.connect.profile.label", "Profile"),
          href: "/connect/profile",
          icon: "👤",
          desc: t("nav.dropdown.connect.profile.desc", "User profile and settings"),
        },
        {
          label: t("nav.dropdown.connect.market.label", "Market"),
          href: "/connect/market",
          icon: "🛒",
          desc: t("nav.dropdown.connect.market.desc", "Cognitive marketplace"),
        },
      ],
    },
    { label: t("nav.primary.5.label", "Pricing"), href: "/pricing" },
  ];

  // ----- AUTH NAVIGATION -----
  const auth: NavItem[] = [
    { label: t("auth.sign_in", "Sign In"), href: "/auth/signin" },
    { label: t("auth.sign_up", "Sign Up"), href: "/auth/signup" },
  ];

  // Hover handlers
  const handleMouseEnter = (href: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(href);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // 切换路由时自动收起下拉和移动菜单
  useEffect(() => {
    const closeAll = () => {
      setActiveDropdown(null);
      setIsMobileMenuOpen(false);
    };
    router.events.on("routeChangeStart", closeAll);
    return () => {
      router.events.off("routeChangeStart", closeAll);
    };
  }, [router.events]);

  // Dropdown renderer
  const renderDropdown = (item: NavItem) => {
    if (!item.dropdown) return null;

    return (
      <div
        className={`absolute top-full left-0 mt-1 w-80 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-gray-200 dark:border-slate-700 py-2 transition-all duration-200 z-[60] ${
          activeDropdown === item.href ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
        }`}
        onMouseEnter={() => handleMouseEnter(item.href)}
        onMouseLeave={handleMouseLeave}
        role="menu"
        aria-label={`${item.label} submenu`}
      >
        {item.dropdown.map((d) => (
          <Link
            key={d.href}
            href={d.href}
            className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            role="menuitem"
          >
            {d.icon && <span className="text-xl flex-shrink-0">{d.icon}</span>}
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm">{d.label}</div>
              {d.desc && <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{d.desc}</div>}
            </div>
            {d.badge && (
              <span className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full flex-shrink-0">
                {d.badge}
              </span>
            )}
          </Link>
        ))}
      </div>
    );
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="flex items-center gap-6 flex-1">
        {primary.map((item) => {
          const active = router.pathname === item.href || (item.href !== "/" && router.pathname.startsWith(item.href));

          return (
            <div key={item.href} className="relative">
              {item.dropdown ? (
                <div
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.href)}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* 父项可点击进入父路由 */}
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 text-sm transition-colors py-2 ${
                      active
                        ? "text-blue-600 font-medium"
                        : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                    }`}
                    aria-haspopup="true"
                    aria-expanded={activeDropdown === item.href}
                  >
                    {item.label}
                    <svg
                      className={`w-4 h-4 transition-transform ${activeDropdown === item.href ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </Link>

                  {renderDropdown(item)}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={`text-sm transition-colors py-2 ${
                    active
                      ? "text-blue-600 font-medium"
                      : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          );
        })}
      </nav>

      {/* Desktop Auth */}
      {showAuth && (
        <div className="hidden md:flex items-center gap-3 ml-6">
          {auth.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                a.href.includes("signup")
                  ? "bg-blue-600 text-white hover:bg-blue-700 font-medium"
                  : "border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700"
              }`}
            >
              {a.label}
            </Link>
          ))}
        </div>
      )}

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen((v) => !v)}
        className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors ml-auto"
        aria-label="Toggle mobile menu"
      >
        <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
          />
        </svg>
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />

          {/* Drawer */}
          <div className="fixed top-16 left-0 right-0 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 z-50 md:hidden max-h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="px-4 py-4 space-y-4">
              {primary.map((item) => {
                const active =
                  router.pathname === item.href || (item.href !== "/" && router.pathname.startsWith(item.href));

                if (item.dropdown) {
                  return (
                    <div key={item.href} className="space-y-2">
                      {/* 父项在移动端也可点 */}
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block font-medium text-sm ${active ? "text-blue-600" : "text-gray-900 dark:text-white"}`}
                      >
                        {item.label}
                      </Link>

                      <div className="pl-4 space-y-2">
                        {item.dropdown.map((d) => (
                          <Link
                            key={d.href}
                            href={d.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-3 py-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                          >
                            {d.icon && <span className="text-lg">{d.icon}</span>}
                            <div className="flex-1">
                              <div className="font-medium text-sm">{d.label}</div>
                              {d.desc && <div className="text-xs text-gray-400 mt-1">{d.desc}</div>}
                            </div>
                            {d.badge && (
                              <span className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full">
                                {d.badge}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block py-2 text-sm transition-colors ${
                      active ? "text-blue-600 font-medium" : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Mobile Auth */}
              {showAuth && (
                <div className="pt-4 border-t border-gray-200 dark:border-slate-700 space-y-3">
                  {auth.map((a) => (
                    <Link
                      key={a.href}
                      href={a.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block px-4 py-3 rounded-lg text-sm text-center transition-colors ${
                        a.href.includes("signup")
                          ? "bg-blue-600 text-white hover:bg-blue-700 font-medium"
                          : "border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700"
                      }`}
                    >
                      {a.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
