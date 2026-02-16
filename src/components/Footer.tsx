// src/components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t mt-20 py-8 text-sm opacity-70">
      <div className="mx-auto max-w-5xl px-6 flex flex-col gap-3">
        <div>GENSIYO © 2026</div>
        <nav className="flex gap-4 flex-wrap">
          <Link href="/learn">Learn</Link>
          <Link href="/method">Method</Link>
          <Link href="/mirror">Mirror</Link>
          <Link href="/connect">Connect</Link>
          <Link href="/membership">Membership</Link>
        </nav>
      </div>
    </footer>
  );
}

