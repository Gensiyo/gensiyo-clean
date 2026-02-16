import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3">
        <Link href="/" className="font-semibold tracking-tight">
          GENSIYO
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link className="opacity-80 hover:opacity-100" href="/learn">
            Learn
          </Link>
          <Link className="opacity-80 hover:opacity-100" href="/method">
            Method
          </Link>
          <Link className="opacity-80 hover:opacity-100" href="/connect">
            Connect
          </Link>
          <Link className="opacity-80 hover:opacity-100" href="/membership">
            Membership
          </Link>
        </nav>
      </div>
    </header>
  );
}

