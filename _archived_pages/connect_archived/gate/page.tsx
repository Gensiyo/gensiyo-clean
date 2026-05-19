// app/connect/gate/page.tsx
"use client";

import { useRouter } from "next/navigation";

export default function ConnectGatePage() {
  const router = useRouter();

  function agreeAndContinue() {
    document.cookie = "member=active; path=/";
    document.cookie = "connect_rules=yes; path=/";
    router.push("/connect/board");
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-16 space-y-8">
      <h1 className="text-2xl font-semibold">Rules & Ethos</h1>

      <p className="opacity-80">
        Calm first. Facts first. No coercion. Preserve reversibility.
      </p>

      <button
        onClick={agreeAndContinue}
        className="w-full rounded-md border px-4 py-3 hover:bg-black/5"
      >
        I agree → Continue
      </button>
    </main>
  );
}

