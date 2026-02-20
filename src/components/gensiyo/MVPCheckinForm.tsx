"use client";

import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { MVP_FIELDS } from "@/lib/gensiyo/mvpFields";
import { groupFields } from "@/lib/gensiyo/mvpFieldHelpers";
import { DEFAULT_CHECKIN, DEFAULT_X } from "@/lib/gensiyo/mvpDefaults";
import type { MVPCheckin, MVPStateVector, FieldDef, MVPCategory } from "@/lib/gensiyo/mvpTypes";
import { updateMVP } from "@/lib/gensiyo/mvpUpdate";

type Props = {
  initialCheckin?: MVPCheckin;
  initialX?: MVPStateVector;
  onSubmit?: (payload: { checkin: MVPCheckin; result: ReturnType<typeof updateMVP> }) => void;
};

function SectionHeader({
  title,
  desc
}: {
  title: string;
  desc?: string;
}) {
  return (
    <div className="mb-4">
      <div className="text-lg font-semibold">{title}</div>
      {desc ? <div className="text-sm opacity-80 mt-1">{desc}</div> : null}
    </div>
  );
}

function SliderField({
  field,
  value,
  onChange
}: {
  field: FieldDef;
  value: number;
  onChange: (v: number) => void;
}) {
  const { t } = useTranslation();

  const min = field.min ?? 0;
  const max = field.max ?? 10;
  const step = field.step ?? 1;

  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-medium">{t(field.labelKey)}</div>
          <div className="text-sm opacity-80 mt-1">{t(field.helpKey)}</div>
        </div>
        <div className="shrink-0 text-base font-semibold tabular-nums">{value}</div>
      </div>

      <div className="mt-4">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full accent-cyan-400"
          aria-label={t(field.labelKey)}
        />
        <div className="mt-2 flex justify-between text-xs opacity-70">
          <span>{t("mvp.scale.low")}</span>
          <span>{t("mvp.scale.high")}</span>
        </div>
      </div>
    </div>
  );
}

function categoryTitleKey(cat: MVPCategory) {
  return `mvp.sections.${cat}.title`;
}
function categoryDescKey(cat: MVPCategory) {
  return `mvp.sections.${cat}.desc`;
}

export default function MVPCheckinForm({ initialCheckin, initialX, onSubmit }: Props) {
  const { t } = useTranslation();

  const [checkin, setCheckin] = useState<MVPCheckin>(initialCheckin ?? DEFAULT_CHECKIN);
  const [currentX, setCurrentX] = useState<MVPStateVector>(initialX ?? DEFAULT_X);

  const grouped = useMemo(() => groupFields(MVP_FIELDS), []);

  const result = useMemo(() => {
    // “currentX” is the baseline state; “checkin” is today’s input snapshot
    return updateMVP(currentX, checkin);
  }, [currentX, checkin]);

  const setField = (key: keyof MVPCheckin, v: number) => {
    setCheckin((prev) => ({ ...prev, [key]: v }));
  };

  const handleReset = () => {
    setCheckin(initialCheckin ?? DEFAULT_CHECKIN);
    setCurrentX(initialX ?? DEFAULT_X);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // move state forward (optional; if you store historical checkins, you might do this server-side)
    setCurrentX(result.nextX);
    onSubmit?.({ checkin, result });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-6 md:p-8">
        <div className="mb-6">
          <div className="text-2xl font-semibold">{t("mvp.title")}</div>
          <div className="mt-2 text-sm opacity-80">{t("mvp.subtitle")}</div>
        </div>

        {/* Warnings */}
        {result.warnings.length > 0 ? (
          <div className="mb-6 space-y-2">
            {result.warnings.map((w, idx) => {
              const tone =
                w.severity === "danger"
                  ? "border-red-500/30 bg-red-500/10"
                  : w.severity === "warn"
                    ? "border-yellow-500/30 bg-yellow-500/10"
                    : "border-white/10 bg-white/5";

              return (
                <div
                  key={`${w.code}-${idx}`}
                  className={`rounded-2xl border p-3 text-sm ${tone}`}
                >
                  {t(w.messageKey)}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm opacity-80">
            {t("mvp.common.note_no_advice")}
          </div>
        )}

        {/* Aggregates mini panel */}
        <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { k: "U", v: result.aggregates.U },
            { k: "G", v: result.aggregates.G },
            { k: "Σ", v: result.aggregates.Sigma },
            { k: "R", v: result.aggregates.Risk }
          ].map((x) => (
            <div key={x.k} className="rounded-2xl border border-white/10 bg-black/30 p-3">
              <div className="text-xs opacity-70">{x.k}</div>
              <div className="text-lg font-semibold tabular-nums">{x.v.toFixed(1)}</div>
            </div>
          ))}
        </div>

        {/* Sections */}
        <div className="space-y-10">
          {(["state", "input", "shock", "signals"] as MVPCategory[]).map((cat) => (
            <section key={cat}>
              <SectionHeader
                title={t(categoryTitleKey(cat))}
                desc={t(categoryDescKey(cat))}
              />

              <div className="grid grid-cols-1 gap-4">
                {grouped[cat].map((field) => (
                  <SliderField
                    key={field.key}
                    field={field}
                    value={Number(checkin[field.key])}
                    onChange={(v) => setField(field.key, v)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Footer notes */}
        <div className="mt-10 text-xs opacity-70">
          <div>{t("mvp.common.privacy_hint")}</div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-2xl border border-white/10 px-4 py-2 text-sm hover:bg-white/5"
          >
            {t("mvp.buttons.reset")}
          </button>
          <button
            type="submit"
            className="rounded-2xl bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-black hover:bg-cyan-400"
          >
            {t("mvp.buttons.submit")}
          </button>
        </div>
      </div>
    </form>
  );
}

