// app/membership/page.tsx
import Link from "next/link";

export default async function MembershipPage({
  searchParams,
}: {
  searchParams?: Promise<{ next?: string }>;
}) {
  const sp = (await searchParams) ?? {};
  const next = (sp.next || "/connect").trim();

  const activateHref = `/membership/activate?next=${encodeURIComponent(next)}`;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Membership</h1>
        <p className="opacity-80">
          Temporary activation for the gating flow (cookie-based).
        </p>
      </header>

      <section className="rounded-lg border p-6 space-y-4">
        <div className="text-sm opacity-80">
          Next: <span className="font-mono">{next}</span>
        </div>

        <Link
          href={activateHref}
          className="inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          Activate membership (demo)
        </Link>

        <div className="text-sm opacity-70">
          This sets <span className="font-mono">member=active</span>.
        </div>
      </section>

      <footer className="text-sm opacity-75">
        <Link className="underline underline-offset-4" href="/">
          Home
        </Link>
        {" · "}
        <Link className="underline underline-offset-4" href="/auth/login">
          Login
        </Link>
      </footer>
    </main>
  );
}

