import Link from "next/link";

export default function DecisionBasicsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header>
        <h1 className="text-2xl font-semibold">Decision-Making Basics</h1>
        <p className="opacity-80 mt-2">
          Minimum viable structure before irreversible choices.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/learn/decision-making-basics/triage" className="rounded-lg border p-4 hover:bg-black/5">
          <div className="font-medium">Triage</div>
          <div className="text-sm opacity-80 mt-1">
            Decide whether engagement is justified.
          </div>
        </Link>

        <Link href="/learn/decision-making-basics/exit" className="rounded-lg border p-4 hover:bg-black/5">
          <div className="font-medium">Exit</div>
          <div className="text-sm opacity-80 mt-1">
            Preserve reversibility and escape paths.
          </div>
        </Link>
      </div>
    </main>
  );
}

