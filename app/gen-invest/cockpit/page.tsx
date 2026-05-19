import { CockpitCard } from "@/components/cockpit/CockpitCard";
// 如果你有 cockpitBus：
import { cockpitBus } from "@/lib/cockpitBus"; // 按你的真实路径改

function fmt(ts?: number | string | null) {
  if (!ts) return "—";
  const d = typeof ts === "number" ? new Date(ts) : new Date(ts);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString();
}

export default function GenInvestCockpit() {
  // 这些时间戳按你现有 snapshot / store 读
  const irm02UpdatedAt = undefined;
  const irm03UpdatedAt = undefined;
  const irm04UpdatedAt = undefined;

  return (
    <div className="grid gap-3">
      <CockpitCard
        title="IRM02"
        subtitle="未锁定"
        href="/gen-invest/irm02"
        right={<span>更新时间 {fmt(irm02UpdatedAt)}</span>}
        onOpen={() => {
          // 可选：进入模块前写入 snapshot
          // cockpitBus.setGenInvestSnapshot({ activeModule: "IRM02", openedAt: Date.now() })
        }}
      >
        Payload — 模块: IRM02
      </CockpitCard>

      <CockpitCard
        title="IRM03"
        subtitle="未锁定"
        href="/gen-invest/irm03"
        right={<span>更新时间 {fmt(irm03UpdatedAt)}</span>}
      >
        Payload — 模块: IRM03
      </CockpitCard>

      <CockpitCard
        title="IRM04"
        subtitle="未锁定"
        href="/gen-invest/irm04"
        right={<span>更新时间 {fmt(irm04UpdatedAt)}</span>}
      >
        Payload — 模块: IRM04
      </CockpitCard>

      <CockpitCard
        title="IRM-08 · Strategic Optionality"
        subtitle="在不可逆之前：检查条件，而非评判他人。"
        href="/gen-invest/irm08"
      >
        不评分，不排名。最终判断权仍属于人。
      </CockpitCard>
    </div>
  );
}

