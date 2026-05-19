import { UserBadge } from "@/components/account/UserBadge";
import type { AccountPageContract } from "@/lib/contracts/accountPage";

export function AccountProfileCard({
  profile,
}: {
  profile: AccountPageContract["profile"];
}) {
  return (
    <div className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-5">
      <UserBadge
        name={profile.name}
        email={profile.email}
        provider={profile.provider}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">User ID</div>
          <div className="mt-2 break-all text-sm text-white/80">
            {profile.userId}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">Email</div>
          <div className="mt-2 text-sm text-white/80">
            {profile.email ?? "Not provided"}
          </div>
        </div>
      </div>
    </div>
  );
}

