// app/connect/membership/page.tsx
import Link from "next/link";
import { cookies } from "next/headers";

export default async function MembershipPage({
  searchParams,
}: {
  searchParams?: Promise<{ next?: string }>;
}) {
  const sp = (await searchParams) ?? {};
  const next = (sp.next || "/connect/board").trim();

  const c = await cookies();
  const userId = c.get("userId")?.value;
  const member = c.get("member")?.value;
  const rules = c.get("connect_rules")?.value;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Connect · Membership & Rules
        </h1>
        <p className="opacity-80">
          To publish, you must be a member and accept Rules & Ethos (session-only).
        </p>
      </header>

      <section className="rounded-xl border p-6 space-y-4">
        <h2 className="text-base font-semibold">1) Membership</h2>
        <p className="text-sm opacity-80">
          Status:{" "}
          <span className="font-medium">
            {userId ? "Logged in" : "Not logged in"}
            {" · "}
            {member === "active" ? "Member active" : "Member not active"}
          </span>
        </p>

        {!userId ? (
          <Link
            className="inline-flex rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            href={`/auth/login?next=${encodeURIComponent("/connect/membership?next=" + next)}`}
          >
            Login first →
          </Link>
        ) : member !== "active" ? (
          <Link
            className="inline-flex rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            href={`/membership/activate?next=${encodeURIComponent("/connect/membership?next=" + next)}`}
          >
            Become member (demo) →
          </Link>
        ) : (
          <div className="text-sm opacity-80">✅ Membership active.</div>
        )}
      </section>

      <section className="rounded-xl border p-6 space-y-4">
        <h2 className="text-base font-semibold">2) Rules & Ethos</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm opacity-85">
          <li>Calm first. No urgency coercion.</li>
          <li>Facts first. Separate evidence from narratives.</li>
          <li>No dehumanization. No targeting.</li>
          <li>Preserve reversibility. Don’t push irreversible commitments.</li>
          <li>Responsibility stays with the decision-maker.</li>
        </ul>

        <p className="text-sm opacity-70">
          Acceptance is session-only: we record only “allowed to post”, not personal attitude.
        </p>

        <p className="text-sm opacity-80">
          Status:{" "}
          <span className="font-medium">
            {rules === "yes" ? "Accepted (session)" : "Not accepted"}
          </span>
        </p>

        {rules === "yes" ? (
          <div className="text-sm opacity-80">✅ Rules accepted.</div>
        ) : (
          <Link
            href={`/connect/membership/accept?next=${encodeURIComponent(next)}`}
            className="inline-flex rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            I agree → continue
          </Link>
        )}
      </section>

      <section className="rounded-xl border p-6 space-y-4">
        <h2 className="text-base font-semibold">3) Continue</h2>
        {userId && member === "active" && rules === "yes" ? (
          <Link
            href={next}
            className="inline-flex rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            Enter posting space →
          </Link>
        ) : (
          <p className="text-sm opacity-75">
            Finish steps 1 and 2 to unlock posting.
          </p>
        )}
      </section>

      <div className="text-sm opacity-75">
        <Link className="underline underline-offset-4" href="/connect">
          Back to Connect
        </Link>
        {" · "}
        <Link className="underline underline-offset-4" href="/">
          Home
        </Link>
      </div>
    </main>
  );
}

