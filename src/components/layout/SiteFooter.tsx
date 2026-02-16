// src/components/layout/SiteFooter.tsx
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t mt-16">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="opacity-75">© {new Date().getFullYear()} GENSIYO</div>

        <div className="flex items-center gap-4">
          <Link className="opacity-75 hover:opacity-100" href="/learn">
            Learn
          </Link>
          <Link className="opacity-75 hover:opacity-100" href="/method">
            Method
          </Link>
          <Link className="opacity-75 hover:opacity-100" href="/connect">
            Connect
          </Link>
          <Link className="opacity-75 hover:opacity-100" href="/membership">
            Membership
          </Link>
        </div>
      </div>
    </footer>
  );
}

