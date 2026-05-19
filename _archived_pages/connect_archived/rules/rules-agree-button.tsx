// app/connect/rules/rules-agree-button.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "gensiyo.connect.allowed";

export default function RulesAgreeButton() {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    setOk(sessionStorage.getItem(KEY) === "1");
  }, []);

  function agree() {
    sessionStorage.setItem(KEY, "1");
    setOk(true);
  }

  return (
    <div className="rounded-xl border p-5 space-y-4">
      <div className="text-sm opacity-80">
        This consent is session-only. No personal attitude is stored.
      </div>

      {!ok ? (
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={agree}
            className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            I agree → continue
          </button>
          <Link
            href="/connect"
            className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition text-center"
          >
            Back to Connect
          </Link>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            href="/connect/board"
            className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            Go to Board →
          </Link>
          <Link
            href="/connect/individual"
            className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            Go to Individual →
          </Link>
        </div>
      )}
    </div>
  );
}

