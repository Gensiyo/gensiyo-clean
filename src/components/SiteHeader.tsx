"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LangSwitch from "@/components/LangSwitch";
import LogoV2 from "@/components/LogoV2";
import CognitiveActiveIndicator from "@/components/CognitiveActiveIndicator";

interface Props {
  currentLang: string;
  isMember: boolean;
}

const NAV = [
  { label: "Home", href: "/" },
  { label: "Learn", href: "/learn" },
  { label: "Mirror", href: "/mirror" },
  { label: "Method", href: "/method" },
  { label: "For Organizations", href: "/for-organizations" },
  { label: "Connect", href: "/connect" },
  { label: "About", href: "/about" },
];

export default function SiteHeader({ currentLang, isMember }: Props) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header className="border-b">
      <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between gap-6">

        {/* Logo */}
        <LogoV2 size="md" variant="full" href="/" priority />

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition ${
                  active
                    ? "font-medium underline underline-offset-4"
                    : "opacity-80 hover:opacity-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <LangSwitch />

          {/* Cognitive Active Indicator */}
          <CognitiveActiveIndicator active={isMember} />
        </div>

      </div>
    </header>
  );
}

