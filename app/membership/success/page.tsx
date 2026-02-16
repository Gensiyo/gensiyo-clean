// app/membership/success/page.tsx
import Link from "next/link";

export default function MembershipSuccessPage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-16 space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Activated</h1>
      <p className="opacity-80">
        Membership is active.
        <br />
        Welcome to Connect.
      </p>

      <Link className="inline-block rounded-md border px-4 py-2 text-sm" href="/connect">
        Enter Connect
      </Link>
    </main>
  );
}

