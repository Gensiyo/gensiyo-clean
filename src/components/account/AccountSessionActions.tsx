import { SignOutButton } from "@clerk/nextjs";

export function AccountSessionActions() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="text-sm text-white/45">Session Actions</div>

      <div className="mt-4 flex flex-wrap gap-3">
        <SignOutButton redirectUrl="/">
          <button
            type="button"
            className="rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-2 text-sm font-medium text-rose-200 hover:bg-rose-400/15"
          >
            Sign out
          </button>
        </SignOutButton>
      </div>

      <p className="mt-4 text-sm text-white/45">
        This signs you out and returns you to the public entry page.
      </p>
    </div>
  );
}

