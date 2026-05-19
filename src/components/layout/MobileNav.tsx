"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AuthContext } from "@/server/auth";
import { MobileLanguageSwitcher } from "@/components/layout/MobileLanguageSwitcher";
import { MobileThemeSwitcher } from "@/components/layout/MobileThemeSwitcher";
import type { ThemeValue } from "@/lib/settings/theme";

type MobileNavItem = {
  href: string;
  label: string;
  exact?: boolean;
};

type LanguageValue = "English" | "Deutsch" | "中文";

function isActive(pathname: string, href: string, exact = false) {
  if (exact) return pathname === href;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNav({
  items,
  auth,
  language = "English",
  languageLabel = "EN",
  theme = "Dark",
  themeLabel = "DK",
}: {
  items: MobileNavItem[];
  auth: AuthContext;
  language?: LanguageValue;
  languageLabel?: string;
  theme?: ThemeValue;
  themeLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80"
      >
        Menu
      </button>

      {open ? (
        <div className="absolute right-0 top-12 z-50 w-72 rounded-2xl border border-white/10 bg-[#0F1522] p-3 shadow-2xl">
          <div className="space-y-1">
            {items.map((item) => {
              const active = isActive(pathname, item.href, item.exact);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-3 py-2 text-sm transition ${
                    active
                      ? "bg-cyan-400/10 text-cyan-100"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-3 border-t border-white/10 pt-3">
            {auth.isAuthenticated && auth.user ? (
              <>
                <Link
                  href="/launch"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"
                >
                  App
                </Link>
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"
                >
                  {auth.user.name ?? auth.user.email ?? "Account"}
                </Link>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"
              >
                Login
              </Link>
            )}

            <MobileLanguageSwitcher
              currentLanguage={language}
              currentLabel={languageLabel}
              onDone={() => setOpen(false)}
            />

            <MobileThemeSwitcher
              currentTheme={theme}
              currentLabel={themeLabel}
              onDone={() => setOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

