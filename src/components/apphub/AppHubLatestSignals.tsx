import type { AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

function toneClass(kind: "risk" | "growth" | "decision") {
  if (kind === "risk") return "border-amber-400/20 bg-amber-400/10";
  if (kind === "growth") return "border-cyan-400/20 bg-cyan-400/10";
  return "border-white/10 bg-white/5";
}

export function AppHubLatestSignals({
  items,
  emptyText,
  openCockpitLabel,
  locale,
}: {
  items: Array<{
    id: string;
    kind: "risk" | "growth" | "decision";
    title: string;
    message: string;
    severity?: string;
  }>;
  emptyText: string;
  openCockpitLabel: string;
  locale: AppLocale;
}) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/45">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className={`rounded-2xl border p-4 ${toneClass(item.kind)}`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="font-medium text-white">{item.title}</div>
            <div className="text-xs uppercase tracking-wide text-white/35">
              {item.kind}
            </div>
          </div>
          <p className="mt-2 text-sm text-white/65">{item.message}</p>
        </div>
      ))}

      <LocalizedLink
        locale={locale}
        href="/cockpit"
        className="inline-flex rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 hover:bg-white/10"
      >
        {openCockpitLabel}
      </LocalizedLink>
    </div>
  );
}

