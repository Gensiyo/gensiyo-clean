// src/components/SiteHeader.tsx
import Link from "next/link";
import type { Lang } from "@/lib/lang";
import LanguageQuickSwitch from "@/components/LanguageQuickSwitch";
import CockpitMini from "@/components/mirror/CockpitMini";

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-xl px-3 py-2 text-sm font-semibold opacity-90 hover:bg-white/10 hover:opacity-100 transition"
    >
      {label}
    </Link>
  );
}

export default function SiteHeader({
  currentLang,
  isMember,
}: {
  currentLang: Lang;
  isMember: boolean;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Left */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-xl px-3 py-2 text-sm font-semibold hover:bg-white/10"
          >
            GENSIYO
          </Link>

          <nav className="hidden md:flex items-center">
            <NavLink href="/" label="Home" />
            <NavLink href="/mirror" label="Mirror" />
            <NavLink href="/learn" label="Learn" />
            <NavLink href="/connect" label="Connect" />
            <NavLink href="/applications" label="Applications" />
            <NavLink href="/about" label="About" />
          </nav>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <CockpitMini />
          </div>

          <LanguageQuickSwitch currentLang={currentLang as any} />

          <div className="hidden sm:flex items-center gap-2 text-xs opacity-80">
            {isMember ? (
              <>
                <Link
                  href="/member"
                  className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10"
                >
                  Member
                </Link>
                <Link
                  href="/logout"
                  className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10"
                >
                  Logout
                </Link>
              </>
            ) : (
              <Link
                href="/login"
                className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile row */}
      <div className="md:hidden border-t border-white/10">
        <div className="mx-auto flex max-w-6xl items-center gap-1 px-3 py-2 overflow-x-auto">
          <NavLink href="/" label="Home" />
          <NavLink href="/mirror" label="Mirror" />
          <NavLink href="/learn" label="Learn" />
          <NavLink href="/connect" label="Connect" />
          <NavLink href="/applications" label="Applications" />
          <NavLink href="/about" label="About" />

          <div className="ml-auto flex items-center gap-2 text-xs opacity-80">
            {isMember ? (
              <>
                <Link
                  href="/member"
                  className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10"
                >
                  Member
                </Link>
                <Link
                  href="/logout"
                  className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10"
                >
                  Logout
                </Link>
              </>
            ) : (
              <Link
                href="/login"
                className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

