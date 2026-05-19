// src/components/common/SiteFooter.tsx
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm opacity-80 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>© {new Date().getFullYear()} GENSIYO</div>

        <div className="flex items-center gap-4">
          <Link className="hover:opacity-100" href="/membership">
            Membership
          </Link>
          <Link className="hover:opacity-100" href="/learn">
            Learn
          </Link>
          <Link className="hover:opacity-100" href="/method">
            Method
          </Link>
        </div>
      </div>
    </footer>
  );
}

