// ════════════════════════════════════════════════════════════════════════════
// STEP 1 — Add to HomeTx interface
// ════════════════════════════════════════════════════════════════════════════
//
//   pathLabel: string;
//   pathTitle: string;
//   pathSub: string;
//   pathComingSoon: string;
//   pathNote: string;
//   pathSteps: {
//     id: string;
//     name: string;
//     role: string;
//     desc: string;
//     href: string;
//     status: "active" | "soon";
//   }[];


// ════════════════════════════════════════════════════════════════════════════
// STEP 2 — Add to translations.en
// ════════════════════════════════════════════════════════════════════════════
/*
  pathLabel: "Learning Path",
  pathTitle: "One real decision.\nFive structured steps.",
  pathSub: "Don't start with theory. Start with a decision you're actually facing.",
  pathComingSoon: "Coming Soon",
  pathNote: "Each step builds on the last. Adjustment Engine is where decision ownership returns to you.",
  pathSteps: [
    { id: "00", name: "Real Decision", role: "Anchor",
      desc: "Name one decision you're currently facing. This becomes the thread running through every step.",
      href: "/dashboard", status: "active" },
    { id: "01", name: "Mirror", role: "Cognitive State",
      desc: "Before deciding, understand where you are. Map your internal drive, external pressure, and actual capacity.",
      href: "/mirror", status: "active" },
    { id: "02", name: "Sandbox", role: "Capability Calibration",
      desc: "Test your reasoning against structured challenges. Find out where your thinking is strong—and where it drifts.",
      href: "/sandbox", status: "active" },
    { id: "03", name: "Cockpit", role: "System Signal",
      desc: "See your three force fields as a whole. Identify the real tension in your situation before making a move.",
      href: "/cockpit", status: "active" },
    { id: "04", name: "Adjustment Engine", role: "Co-Orchestration",
      desc: "Bring your Cockpit state into a structured dialogue. AI challenges your assumptions. You form your own conclusion.",
      href: "/adjustment", status: "active" },
  ],
*/


// ════════════════════════════════════════════════════════════════════════════
// STEP 3 — Add to translations.de
// ════════════════════════════════════════════════════════════════════════════
/*
  pathLabel: "Lernpfad",
  pathTitle: "Eine echte Entscheidung.\nFünf strukturierte Schritte.",
  pathSub: "Beginnen Sie nicht mit Theorie. Beginnen Sie mit einer Entscheidung, vor der Sie gerade stehen.",
  pathComingSoon: "Demnächst",
  pathNote: "Jeder Schritt baut auf dem letzten auf. Adjustment Engine ist der Ort, an dem die Entscheidungsverantwortung zu Ihnen zurückkehrt.",
  pathSteps: [
    { id: "00", name: "Echte Entscheidung", role: "Anker",
      desc: "Benennen Sie eine Entscheidung, mit der Sie gerade konfrontiert sind. Sie wird zum roten Faden durch alle Schritte.",
      href: "/dashboard", status: "active" },
    { id: "01", name: "Mirror", role: "Kognitiver Zustand",
      desc: "Bevor Sie entscheiden, verstehen Sie, wo Sie stehen. Kartieren Sie Ihren Antrieb, den externen Druck und Ihre tatsächliche Kapazität.",
      href: "/mirror", status: "active" },
    { id: "02", name: "Sandbox", role: "Fähigkeitskalibrierung",
      desc: "Testen Sie Ihr Denken gegen strukturierte Herausforderungen. Finden Sie heraus, wo Ihr Denken stark ist—und wo es abweicht.",
      href: "/sandbox", status: "active" },
    { id: "03", name: "Cockpit", role: "Systemsignal",
      desc: "Sehen Sie Ihre drei Kraftfelder als Ganzes. Identifizieren Sie die echte Spannung in Ihrer Situation, bevor Sie handeln.",
      href: "/cockpit", status: "active" },
    { id: "04", name: "Adjustment Engine", role: "Co-Orchestration",
      desc: "Bringen Sie Ihren Cockpit-Zustand in einen strukturierten Dialog. AI hinterfragt Ihre Annahmen. Sie bilden Ihre eigene Schlussfolgerung.",
      href: "/adjustment", status: "active" },
  ],
*/


// ════════════════════════════════════════════════════════════════════════════
// STEP 4 — Add to translations.zh
// ════════════════════════════════════════════════════════════════════════════
/*
  pathLabel: "学习路径",
  pathTitle: "一个真实决策。\n五个结构化步骤。",
  pathSub: "不要从理论开始。从你正在面对的一个真实决策开始。",
  pathComingSoon: "即将上线",
  pathNote: "每一步建立在上一步的基础上。Adjustment Engine 是判断主权回归的地方。",
  pathSteps: [
    { id: "00", name: "真实决策", role: "锚点",
      desc: "命名一个你当前面临的决策。它将成为贯穿每个步骤的主线。",
      href: "/dashboard", status: "active" },
    { id: "01", name: "Mirror", role: "认知状态",
      desc: "决策之前，先了解你在哪里。映射你的内驱力、外部压力和实际能力。",
      href: "/mirror", status: "active" },
    { id: "02", name: "Sandbox", role: "能力校准",
      desc: "用结构化挑战测试你的推理。找出你的思维在哪里强——在哪里漂移。",
      href: "/sandbox", status: "active" },
    { id: "03", name: "Cockpit", role: "系统信号",
      desc: "将你的三力场作为整体来看。在行动之前，识别你情境中真正的张力。",
      href: "/cockpit", status: "active" },
    { id: "04", name: "Adjustment Engine", role: "人机协同",
      desc: "带着你的 Cockpit 状态进入结构化对话。AI 挑战你的假设。你形成自己的结论。",
      href: "/adjustment", status: "active" },
  ],
*/


// ════════════════════════════════════════════════════════════════════════════
// STEP 5 — Add to <style> block inside the component
// ════════════════════════════════════════════════════════════════════════════
/*
  .h-path-step {
    display: grid;
    grid-template-columns: 56px 1fr auto;
    align-items: start;
    gap: 0 2rem;
    padding: 2rem 0;
    border-bottom: 1px solid #1a1a22;
    text-decoration: none;
    color: inherit;
    transition: background .2s;
  }
  .h-path-step:hover { background: rgba(200,169,110,0.02); }
  .h-path-step:hover .h-path-arrow { color: #c8a96e; transform: translateX(4px); }
  .h-path-arrow { color: #2a2a38; font-size: 1rem; transition: color .2s, transform .2s; padding-top: 6px; }
  .h-path-step-soon { opacity: 0.4; pointer-events: none; }
  @media(max-width: 600px) {
    .h-path-step { grid-template-columns: 40px 1fr; }
    .h-path-arrow { display: none; }
  }
*/


// ════════════════════════════════════════════════════════════════════════════
// STEP 6 — Insert this JSX block in page.tsx after Section 5's <div className="h-div" />
//          and BEFORE Section 6 (Decision Infrastructure)
//          Call it as: <LearningPathSection tx={tx} serif={serif} mono={mono} isZh={isZh} />
// ════════════════════════════════════════════════════════════════════════════

import Link from "next/link";

interface PathStep {
  id: string;
  name: string;
  role: string;
  desc: string;
  href: string;
  status: "active" | "soon";
}

export function LearningPathSection({
  tx,
  serif,
  mono,
  isZh,
}: {
  tx: any;
  serif: string;
  mono: string;
  isZh: boolean;
}) {
  return (
    <>
      <div className="h-div" />

      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>

        {/* Header row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "end",
          marginBottom: "4rem",
        }}>
          <div>
            <p style={{
              fontFamily: mono,
              fontSize: "0.62rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase" as const,
              color: "#4a4840",
              marginBottom: "1.5rem",
            }}>
              {tx.pathLabel}
            </p>
            <h2 style={{
              fontFamily: serif,
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 300,
              letterSpacing: isZh ? "0" : "-0.02em",
              color: "#f0ede6",
              lineHeight: 1.2,
              whiteSpace: "pre-line",
            }}>
              {tx.pathTitle}
            </h2>
          </div>
          <div>
            <p style={{
              fontFamily: isZh ? serif : mono,
              fontSize: "0.82rem",
              color: "#5a5850",
              lineHeight: 1.85,
              letterSpacing: isZh ? "0.04em" : "0.02em",
            }}>
              {tx.pathSub}
            </p>
          </div>
        </div>

        {/* Step list */}
        <div style={{ borderTop: "1px solid #1a1a22" }}>
          {tx.pathSteps.map((step: PathStep, i: number) => {
            const isSoon = step.status === "soon";
            return isSoon ? (
              <div key={step.id} className="h-path-step h-path-step-soon">
                <StepId id={step.id} i={i} total={tx.pathSteps.length} isSoon />
                <StepContent
                  step={step} serif={serif} mono={mono} isZh={isZh}
                  isSoon comingSoon={tx.pathComingSoon}
                />
              </div>
            ) : (
              <Link key={step.id} href={step.href} className="h-path-step">
                <StepId id={step.id} i={i} total={tx.pathSteps.length} />
                <StepContent
                  step={step} serif={serif} mono={mono} isZh={isZh}
                  comingSoon={tx.pathComingSoon}
                />
                <div className="h-path-arrow">→</div>
              </Link>
            );
          })}
        </div>

        {/* Footer note */}
        <p style={{
          marginTop: "2.5rem",
          fontFamily: mono,
          fontSize: "0.65rem",
          color: "#2a2a38",
          letterSpacing: "0.12em",
          lineHeight: 1.8,
        }}>
          {tx.pathNote}
        </p>
      </section>
    </>
  );
}

function StepId({
  id, i, total, isSoon = false,
}: {
  id: string; i: number; total: number; isSoon?: boolean;
}) {
  return (
    <div style={{ paddingTop: "4px" }}>
      <span style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.58rem",
        letterSpacing: "0.18em",
        color: isSoon ? "rgba(200,169,110,0.4)" : "#c8a96e",
        display: "block",
        marginBottom: "10px",
      }}>
        {id}
      </span>
      {i < total - 1 && (
        <div style={{
          width: "1px",
          height: "calc(100% - 28px)",
          background: "linear-gradient(to bottom, rgba(200,169,110,0.2), rgba(200,169,110,0.03))",
          marginLeft: "4px",
        }} />
      )}
    </div>
  );
}

function StepContent({
  step, serif, mono, isZh, isSoon = false, comingSoon,
}: {
  step: PathStep;
  serif: string;
  mono: string;
  isZh: boolean;
  isSoon?: boolean;
  comingSoon: string;
}) {
  return (
    <div>
      <div style={{
        display: "flex",
        alignItems: "baseline",
        gap: "1rem",
        marginBottom: "0.6rem",
        flexWrap: "wrap" as const,
      }}>
        <h3 style={{
          fontFamily: serif,
          fontSize: "1.4rem",
          fontWeight: 300,
          color: "#f0ede6",
          letterSpacing: isZh ? "0" : "-0.01em",
        }}>
          {step.name}
        </h3>
        <span style={{
          fontFamily: mono,
          fontSize: "0.6rem",
          letterSpacing: "0.14em",
          color: "#3a3a48",
          textTransform: "uppercase" as const,
          paddingTop: "2px",
        }}>
          {step.role}
        </span>
        {isSoon && (
          <span style={{
            fontFamily: mono,
            fontSize: "0.55rem",
            letterSpacing: "0.14em",
            color: "#c8a96e",
            opacity: 0.7,
            border: "1px solid rgba(200,169,110,0.25)",
            padding: "2px 8px",
            textTransform: "uppercase" as const,
          }}>
            {comingSoon}
          </span>
        )}
      </div>
      <p style={{
        fontFamily: isZh ? serif : mono,
        fontSize: "0.78rem",
        color: "rgba(232,228,220,0.72)",
        lineHeight: 1.8,
        letterSpacing: isZh ? "0.04em" : "0.02em",
        maxWidth: 520,
      }}>
        {step.desc}
      </p>
    </div>
  );
}
