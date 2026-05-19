"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updatePreferencesAction } from "@/server/actions/updatePreferencesAction";
import type { AccountPageContract } from "@/lib/contracts/accountPage";

type AccountPreferencesFormProps = {
  preferences: AccountPageContract["preferences"];
  labels: {
    languageField: string;
    themeField: string;
    memoryField: string;

    themeDark: string;
    themeLight: string;
    themeSystem: string;

    memoryEnabledLater: string;
    memoryOn: string;
    memoryOff: string;

    save: string;
    reset: string;
    saving: string;
    success: string;
    failed: string;
    note: string;
  };
};

export function AccountPreferencesForm({
  preferences,
  labels,
}: AccountPreferencesFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [language, setLanguage] = useState(preferences.language);
  const [theme, setTheme] = useState(preferences.theme);
  const [memory, setMemory] = useState(preferences.memory);

  const [status, setStatus] = useState<{
    kind: "idle" | "success" | "error";
    message?: string;
  }>({ kind: "idle" });

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    startTransition(async () => {
      setStatus({ kind: "idle" });

      const result = await updatePreferencesAction({
        language,
        theme,
        memory,
      });

      if (result.ok) {
        setStatus({
          kind: "success",
          message: labels.success,
        });
        router.refresh();
      } else {
        setStatus({
          kind: "error",
          message: result.error ?? labels.failed,
        });
      }
    });
  }

  function onReset() {
    setLanguage(preferences.language);
    setTheme(preferences.theme);
    setMemory(preferences.memory);
    setStatus({ kind: "idle" });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        <label className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">{labels.languageField}</div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#0F1522] px-3 py-2 text-sm text-white outline-none"
          >
            <option>English</option>
            <option>Deutsch</option>
            <option>中文</option>
          </select>
        </label>

        <label className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">{labels.themeField}</div>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#0F1522] px-3 py-2 text-sm text-white outline-none"
          >
            <option value="Dark">{labels.themeDark}</option>
            <option value="Light">{labels.themeLight}</option>
            <option value="System">{labels.themeSystem}</option>
          </select>
        </label>

        <label className="rounded-xl border border-white/10 bg-black/10 p-3">
          <div className="text-xs text-white/35">{labels.memoryField}</div>
          <select
            value={memory}
            onChange={(e) => setMemory(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#0F1522] px-3 py-2 text-sm text-white outline-none"
          >
            <option value="Enabled later">{labels.memoryEnabledLater}</option>
            <option value="On">{labels.memoryOn}</option>
            <option value="Off">{labels.memoryOff}</option>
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

