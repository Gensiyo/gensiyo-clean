"use client";

import type { Lang } from "@/lib/lang";
import { CockpitCard } from "@/components/cockpit/CockpitCard";
import { CockpitPayloadDrawer } from "@/components/cockpit/CockpitPayloadDrawer";

function t(lang: Lang) {
  if (lang === "zh")
    return {
      locked: "已锁定",
      unlocked: "未锁定",
      mirror: "Mirror · IRM",
      invest: "GEN-INVEST · IRM",
      irm08Subtitle: "在不可逆之前：检查条件，而非评判他人。",
      irm08Body: "不评分，不排名。最终判断权仍属于人。",
    };
  if (lang === "de")
    return {
      locked: "Locked",
      unlocked: "Unlocked",
      mirror: "Mirror · IRM",
      invest: "GEN-INVEST · IRM",
      irm08Subtitle: "Vor dem Irreversiblen: Bedingungen prüfen, nicht Menschen bewerten.",
      irm08Body: "Kein Scoring, kein Ranking. Das letzte Urteil bleibt beim Menschen.",
    };
  return {
    locked: "Locked",
    unlocked: "Unlocked",
    mirror: "Mirror · IRM",
    invest: "GEN-INVEST · IRM",
    irm08Subtitle: "Before irreversibility: check conditions, not judge others.",
    irm08Body: "No scoring, no ranking. Final judgment remains human.",
  };
}

function getMirrorModule(
  state: any,
  key: "irm01_last" | "irm02_last" | "irm03_last" | "irm04_last"
) {
  const hit = state?.mirror?.[key] ?? null;
  const ts = hit?.ts ?? null;
  const locked = !!hit?.locked;
  const payload = hit?.payload ?? hit; // 兼容：你 persistMirrorModule 写 payload；否则直接显示整体
  return { ts, locked, payload, raw: hit };
}

export default function CockpitModuleSummary({
  lang,
  state,
}: {
  lang: Lang;
  state: any;
}) {
  const L = t(lang);

  const irm01 = getMirrorModule(state, "irm01_last");
  const irm02 = getMirrorModule(state, "irm02_last");
  const irm03 = getMirrorModule(state, "irm03_last");
  const irm04 = getMirrorModule(state, "irm04_last");

  const gi = state?.genInvest ?? null;
  const irm08 = gi?.irm08 ?? gi?.irm08_last ?? null;
  const irm08ts = irm08?.ts ?? irm08?.updatedAt ?? null;

  return (
    <div className="space-y-4">
      <div className="text-xs font-semibold opacity-70">{L.mirror}</div>

      <div className="space-y-3">
        <CockpitCard
          title="IRM-01"
          subtitle={irm01.locked ? L.locked : L.unlocked}
          href="/mirror/irm-01"
          right={<CockpitPayloadDrawer label="IRM-01" ts={irm01.ts} payload={irm01.raw} />}
        >
          主导驱动识别：∇Φ / Σ / ● 的入口短检视。
        </CockpitCard>

        <CockpitCard
          title="IRM-02"
          subtitle={irm02.locked ? L.locked : L.unlocked}
          href="/mirror/irm-02"
          right={<CockpitPayloadDrawer label="IRM-02" ts={irm02.ts} payload={irm02.raw} />}
        >
          环境扭曲（Σ）：外部节奏、压力、叙事噪声的影响。
        </CockpitCard>

        <CockpitCard
          title="IRM-03"
          subtitle={irm03.locked ? L.locked : L.unlocked}
          href="/mirror/irm-03"
          right={<CockpitPayloadDrawer label="IRM-03" ts={irm03.ts} payload={irm03.raw} />}
        >
          内核稳定（●）：承载不确定性与暂停空间的能力。
        </CockpitCard>

        <CockpitCard
          title="IRM-04"
          subtitle={irm04.locked ? L.locked : L.unlocked}
          href="/mirror/irm-04"
          right={<CockpitPayloadDrawer label="IRM-04" ts={irm04.ts} payload={irm04.raw} />}
        >
          不可逆雷达：I / B / CG → 行动闸门（Gate）。
        </CockpitCard>
      </div>

      {irm08ts ? (
        <div className="pt-2 space-y-3">
          <div className="text-xs font-semibold opacity-70">{L.invest}</div>

          <CockpitCard
            title="IRM-08 · Strategic Optionality"
            subtitle={L.irm08Subtitle}
            href="/gen-invest/irm/irm-08"
            right={<CockpitPayloadDrawer label="IRM-08" ts={irm08ts} payload={irm08} />}
          >
            {L.irm08Body}
          </CockpitCard>
        </div>
      ) : null}
    </div>
  );
}

