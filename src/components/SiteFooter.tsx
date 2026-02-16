"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface FooterProps {
  isMember?: boolean;
}

export default function SiteFooter({ isMember }: FooterProps) {
  const pathname = usePathname();

  return (
    <footer className="border-t mt-16">
      <div className="mx-auto max-w-5xl px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm">

        {/* Left */}
        <div className="space-y-1">
          <div className="font-medium">GENSIYO</div>
          <div className="opacity-70">© 2026</div>
        </div>

        {/* Center */}
        <div className="flex flex-wrap gap-4 opacity-80">
          <Link href="/about">About</Link>
          <Link href="/about/integrity">Integrity</Link>
          <Link href="/about/architecture">Architecture</Link>
          <Link href="/about/roadmap">Roadmap</Link>
          <Link href="/about/license" className="opacity-70 hover:opacity-100">
  License
  </Link>
    </div>

        {/* Right – Member */}
        <div className="opacity-80">
          {isMember ? (
            <Link href="/logout" className="hover:underline">
              Member · Abmelden
            </Link>
          ) : (
            <Link href="/login" className="hover:underline">
              Member · Anmelden
            </Link>
          )}
        </div>

      </div>
    </footer>
  );
}

