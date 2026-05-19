"use client";

import { useState, useTransition } from "react";
import { updateWorkspaceDefaultsAction } from "@/server/actions/updateWorkspaceDefaultsAction";
import type { AccountPageContract } from "@/lib/contracts/accountPage";

type AccountWorkspaceFormProps = {
  workspace: AccountPageContract["workspace"];
  labels: {
    defaultEntryField: string;
    preferredDecisionToolField: string;
    preferredTrainingModeField: string;

    decisionToolIRM09: string;
    decisionToolScenarioComparison: string;
    decisionToolMirrorIRM: string;

    trainingModeCognitiveGym: string;
    trainingModeStrategyLab: string;
    trainingModeFutureLab: string;

    save: string;
    reset: string;
    saving: string;
    success: string;
    failed: string;
    note: string;
  };
};

export function AccountWorkspaceForm({
  workspace,
  labels,
}: AccountWorkspaceFormProps) {
  const [isPending, startTransition] = useTransition();

  const [defaultEntry, setDefaultEntry] = useState(workspace.defaultEntry);
  const [preferredDecisionTool, setPreferredDecisionTool] = useState(
    workspace.preferredDecisionTool,
  );
  const [preferredTrainingMode, setPreferredTrainingMode] = useState(
    workspace.preferredTrainingMode,
  );

  const [status, setStatus] = useState<{
    kind: "idle" | "success" | "error";
    message?: string;
  }>({ kind: "idle" });

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    startTransition(async () => {
      setStatus({ kind: "idle" });

      const result = await updateWorkspaceDefaultsAction({
        defaultEntry,
        preferredDecisionTool,
        preferredTrainingMode,
      });

      if (result.ok) {
        setStatus({
          kind: "success",
          message: labels.success,
        });
      } else {
        setStatus({
          kind: "error",
          message: result.error ?? labels.failed,
        });
      }
    });
  }

  function onReset() {
    setDefaultEntry(workspace.defaultEntry);
    setPreferredDecisionTool(workspace.preferredDecisionTool);
    setPreferredTrainingMode(workspace.preferredTrainingMode);
    setStatus({ kind: "idle" });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        <label className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">{labels.defaultEntryField}</div>
          <select
            value={defaultEntry}
            onChange={(e) => setDefaultEntry(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#0F1522] px-3 py-2 text-sm text-white outline-none"
          >
            <option value="/app">/app</option>
            <option value="/cockpit">/cockpit</option>
            <option value="/gen-invest/irm09">/gen-invest/irm09</option>
            <option value="/sandbox">/sandbox</option>
            <option value="/mirror">/mirror</option>
          </select>
        </label>

        <label className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">{labels.preferredDecisionToolField}</div>
          <select
            value={preferredDecisionTool}
            onChange={(e) => setPreferredDecisionTool(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#0F1522] px-3 py-2 text-sm text-white outline-none"
          >
            <option value="IRM-09">{labels.decisionToolIRM09}</option>
            <option value="Scenario Comparison">{labels.decisionToolScenarioComparison}</option>
            <option value="Mirror + IRM">{labels.decisionToolMirrorIRM}</option>
          </select>
        </label>

        <label className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">{labels.preferredTrainingModeField}</div>
          <select
            value={preferredTrainingMode}
            onChange={(e) => setPreferredTrainingMode(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#0F1522] px-3 py-2 text-sm text-white outline-none"
          >
            <option value="Cognitive Gym">{labels.trainingModeCognitiveGym}</option>
            <option value="Strategy Lab">{labels.trainingModeStrategyLab}</option>
            <option value="Future Lab">{labels.trainingModeFutureLab}</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 hover:bg-cyan-400/15 disabled:opacity-50"
        >
          {isPending ? labels.saving : labels.save}
        </button>

        <button
          type="button"
          onClick={onReset}
          disabled={isPending}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 hover:bg-white/10 disabled:opacity-50"
        >
          {labels.reset}
        </button>

        {status.kind === "success" ? (
          <div className="text-sm text-cyan-200">{status.message}</div>
        ) : null}

        {status.kind === "error" ? (
          <div className="text-sm text-rose-300">{status.message}</div>
        ) : null}
      </div>

      <div className="text-sm text-white/45">{labels.note}</div>
    </form>
  );
}

