import type { AccountPageContract } from "@/lib/contracts/accountPage";

export function AccountPreferencesCard({
  preferences,
}: {
  preferences: AccountPageContract["preferences"];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="text-sm text-white/45">Preferences</div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">Language</div>
          <div className="mt-2 text-sm text-white/80">{preferences.language}</div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">Theme</div>
          <div className="mt-2 text-sm text-white/80">{preferences.theme}</div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">Memory</div>
          <div className="mt-2 text-sm text-white/80">{preferences.memory}</div>
        </div>
      </div>

      <div className="mt-4 text-sm text-white/45">
        These settings are placeholders for future persistence and user-level customization.
      </div>
    </div>
  );
}

