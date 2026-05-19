import type { AccountPageContract } from "@/lib/contracts/accountPage";

export function AccountAuthCard({
  auth,
}: {
  auth: AccountPageContract["auth"];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="text-sm text-white/45">Authentication</div>
      <div className="mt-3 text-lg font-medium text-white">{auth.statusLabel}</div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">Provider</div>
          <div className="mt-2 text-sm text-white/80">{auth.provider}</div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">Session</div>
          <div className="mt-2 text-sm text-white/80">
            {auth.isAuthenticated ? "Active" : "Inactive"}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-black/10 p-3 text-sm text-white/45">
        Sign out, provider switching, and session management can be added later
        without changing the page structure.
      </div>
    </div>
  );
}

