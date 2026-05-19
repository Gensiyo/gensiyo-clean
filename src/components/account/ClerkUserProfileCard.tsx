import { UserProfile } from "@clerk/nextjs";
import { Settings, LayoutDashboard } from "lucide-react";
import { AccountPreferencesForm } from "@/components/account/AccountPreferencesForm";
import { AccountWorkspaceForm } from "@/components/account/AccountWorkspaceForm";
import type { AccountPageContract } from "@/lib/contracts/accountPage";

export function ClerkUserProfileCard({
  preferences,
  workspace,
}: {
  preferences: AccountPageContract["preferences"];
  workspace: AccountPageContract["workspace"];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4">
      <UserProfile
        routing="path"
        path="/account"
        appearance={{
          elements: {
            rootBox: "w-full",
            card: "shadow-none bg-transparent",
            navbar: "border-r border-white/10",
            navbarButton:
              "text-white/70 hover:bg-white/5 hover:text-white data-[active=true]:bg-cyan-400/10 data-[active=true]:text-cyan-100",
            pageScrollBox: "bg-transparent",
            profileSectionTitleText: "text-white",
            profileSectionContent: "border border-white/10 bg-black/10 rounded-2xl",
            formButtonPrimary:
              "bg-cyan-400/10 text-cyan-100 border border-cyan-400/30 hover:bg-cyan-400/15 shadow-none",
            formFieldInput:
              "bg-[#0F1522] border border-white/10 text-white placeholder:text-white/30",
          },
        }}
      >
        <UserProfile.Page
          label="Workspace Settings"
          labelIcon={<Settings className="h-4 w-4" />}
          url="workspace"
        >
          <div className="space-y-6 p-1">
            <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
              <div className="mb-4 text-sm font-medium text-white">
                Preferences
              </div>
              <AccountPreferencesForm preferences={preferences} />
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
              <div className="mb-4 text-sm font-medium text-white">
                Workspace Defaults
              </div>
              <AccountWorkspaceForm workspace={workspace} />
            </div>
          </div>
        </UserProfile.Page>

        <UserProfile.Link
          label="Open Cockpit"
          labelIcon={<LayoutDashboard className="h-4 w-4" />}
          url="/cockpit"
        />
      </UserProfile>
    </div>
  );
}

