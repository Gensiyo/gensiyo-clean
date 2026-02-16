import Link from "next/link";

export default function EnterpriseMethodPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Enterprise Method</h1>
        <p className="opacity-80">Enterprise adaptation placeholder.</p>
      </header>

      <section className="rounded-lg border p-5 space-y-2 text-sm">
        <p className="opacity-85">Draft here: policy guardrails, authority/consequence alignment, repairability design.</p>
      </section>

      <footer className="text-sm opacity-75">
        <Link className="underline underline-offset-4" href="/enterprise">Back to Enterprise</Link>
      </footer>
    </main>
  );
}
