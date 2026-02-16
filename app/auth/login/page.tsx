// app/auth/login/page.tsx
import Link from "next/link";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<{ next?: string }>;
}) {
  const sp = (await searchParams) ?? {};
  const next = (sp.next || "/connect").trim();

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Login</h1>
        <p className="opacity-80">Temporary login for the gating flow.</p>
      </header>

      <section className="rounded-lg border p-6 space-y-4">
        <form method="post" action="/auth/login/submit" className="space-y-3">
          <input type="hidden" name="next" value={next} />

          <button
            type="submit"
            className="w-full rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            Sign in (demo)
          </button>

          <p className="text-sm opacity-70">
            After signing in, you will be redirected to <span className="font-medium">{next}</span>.
          </p>
        </form>

        <div className="text-sm flex items-center gap-3">
          <Link href="/" className="opacity-80 hover:opacity-100">
            Home
          </Link>
          <span className="opacity-40">·</span>
          <Link href={`/membership?next=${encodeURIComponent(next)}`} className="opacity-80 hover:opacity-100">
            Membership
          </Link>
        </div>
      </section>
    </main>
  );
}

