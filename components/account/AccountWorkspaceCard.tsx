import type { AccountPageContract } from "@/lib/contracts/accountPage";

export function AccountWorkspaceCard({
  workspace,
}: {
  workspace: AccountPageContract["workspace"];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="text-sm text-white/45">Workspace Defaults</div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">Default Entry</div>
          <div className="mt-2 text-sm text-white/80">{workspace.defaultEntry}</div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">Decision Tool</div>
          <div className="mt-2 text-sm text-white/80">
            {workspace.preferredDecisionTool}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">Training Mode</div>
          <div className="mt-2 text-sm text-white/80">
            {workspace.preferredTrainingMode}
          </div>
        </div>
      </div>
    </div>
  );
}
