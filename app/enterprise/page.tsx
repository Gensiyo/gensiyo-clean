import Link from "next/link";

export default function EnterpriseHome() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Enterprise</h1>
        <p className="opacity-80">Workshops & governance design (placeholder).</p>
      </header>

      <section className="grid gap-3">
        <Link className="rounded-lg border p-4 hover:bg-black/5" href="/enterprise/workshop">
          Workshop
        </Link>
        <Link className="rounded-lg border p-4 hover:bg-black/5" href="/enterprise/method">
          Enterprise Method
        </Link>
      </section>

      <footer className="text-sm opacity-75">
        <Link className="underline underline-offset-4" href="/">Home</Link>
      </footer>
    </main>
  );
}
