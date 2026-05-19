import type { Lang } from "@/lib/lang";
import { buildSemesterReport, DEFAULT_THRESHOLDS, type TranscriptEntry } from "@/lib/sandbox/semesterReport";

export type AdvisorMode = "voice" | "silence";
export type VoiceStyle = "mirror" | "coach" | "socratic";

export type AdvisorOutput = {
  mode: AdvisorMode;
  style?: VoiceStyle;
  title: string;
  lines: string[];     // 1~4 行（短、克制）
  action?: {           // 一次只给 1 个可逆动作
    label: string;
    ifThen: string;    // If–Then implementation intention
    next?: string;     // optional next step
  };
  reasonTags: string[]; // 透明：为什么这么说（但不争辩）
};

function pick(lang: Lang, zh: string, de: string, en: string) {
  if (lang === "zh") return zh;
  if (lang === "de") return de;
  return en;
}

function socraticQ(lang: Lang) {
  // 参考 Socratic Questioning 的常见类型：澄清/假设/证据/后果/视角  [oai_citation:2‡cetl.uconn.edu](https://cetl.uconn.edu/resources/teaching-your-course/leading-effective-discussions/socratic-questions/?utm_source=chatgpt.com)
  return [
    pick(lang, "你这里的“事实”指的具体是哪一条？", "Was genau ist hier die konkrete „Tatsache“?", "What exactly is the concrete “fact” here?"),
    pick(lang, "你当前的关键假设是什么？它可能错在哪里？", "Welche Annahme ist zentral—wo könnte sie falsch sein?", "What is your key assumption—where could it be wrong?"),
    pick(lang, "如果你什么都不做，7天后最可能发生什么？", "Wenn du nichts tust—was passiert in 7 Tagen am ehesten?", "If you do nothing, what’s most likely in 7 days?"),
  ];
}

export function runAdvisor(lang: Lang, entries: TranscriptEntry[]) : AdvisorOutput {
  const rep = buildSemesterReport(lang, entries, DEFAULT_THRESHOLDS);

  const reasonTags: string[] = [];
  if (rep.n < DEFAULT_THRESHOLDS.minEntries) reasonTags.push("data:insufficient");
  if (rep.droughtShare >= DEFAULT_THRESHOLDS.droughtWarnShare) reasonTags.push("weather:drought_high");
  if (rep.stormShare >= DEFAULT_THRESHOLDS.stormWarnShare) reasonTags.push("weather:storm_high");

  const highRisk = reasonTags.includes("weather:storm_high") || reasonTags.includes("weather:drought_high");
  const insufficient = reasonTags.includes("data:insufficient");

  // ✅ Silence policy：数据不足 或 风险过高 → 少说话，只给一个可逆动作
  if (insufficient || highRisk) {
    const title = pick(lang, "导师沉默", "Mentor-Schweigen", "Advisor Silence");
    const lines = [
      pick(lang, "我先不解释。", "Ich erkläre es noch nicht.", "I won’t explain yet."),
      pick(lang, "先把下一步变得可逆。", "Mach den nächsten Schritt reversibel.", "Make the next step reversible."),
      pick(lang, "你需要的是空间，而不是结论。", "Du brauchst Raum, nicht ein Urteil.", "You need space, not a conclusion."),
    ];

    const action = {
      label: pick(lang, "一个可逆动作", "Ein reversibler Schritt", "One reversible step"),
      // Implementation intention: If–Then plan  [oai_citation:3‡KOPS](https://kops.uni-konstanz.de/bitstreams/c5d2b466-4ee4-4fb1-a22c-867d5f86d86e/download?utm_source=chatgpt.com)
      ifThen: pick(
        lang,
        "如果我想立刻做决定，那么我先写下 2 个退出条件 + 1 个止损阈值，再等 24 小时。",
        "Wenn ich sofort entscheiden will, dann schreibe ich 2 Exit-Bedingungen + 1 Stop-Loss und warte 24h.",
        "If I feel urged to decide now, then I write 2 exit conditions + 1 stop-loss and wait 24h."
      ),
      next: pick(lang, "然后再回来做一次 IRM-04。", "Dann IRM-04 erneut.", "Then run IRM-04 again."),
    };

    return { mode: "silence", title, lines, action, reasonTags };
  }

  // ✅ Voice policy：可说话时，优先 Mirror → Coach → Socratic
  // OARS: open questions / affirmations / reflections / summaries  [oai_citation:4‡iod.unh.edu](https://iod.unh.edu/sites/default/files/media/2021-10/motivational-interviewing-the-basics-oars.pdf?utm_source=chatgpt.com)
  const title = pick(lang, "导师反馈", "Mentor-Feedback", "Advisor Feedback");

  // 简单分流：μ↓但Ω↑不足→coach；两者都好→mirror；两者都弱→socratic
  const muOK = rep.avgMuDown >= DEFAULT_THRESHOLDS.muDownGood;
  const omegaOK = rep.avgOmegaUp >= DEFAULT_THRESHOLDS.omegaUpGood;

  if (muOK && omegaOK) {
    return {
      mode: "voice",
      style: "mirror",
      title,
      lines: [
        pick(lang, "我看到你在变稳：μ 在下降，同时 Ω 在扩大。", "Du wirst stabiler: μ↓ und Ω↑.", "You’re stabilizing: μ↓ while Ω↑."),
        pick(lang, "别加速。把这种节奏保持 7 天。", "Nicht beschleunigen. Halte das 7 Tage.", "Don’t speed up. Hold this pace for 7 days."),
      ],
      action: {
        label: pick(lang, "保持窗口", "Fenster halten", "Hold the window"),
        ifThen: pick(
          lang,
          "如果我想加码承诺，那么我先把承诺拆成 2 个可逆子步，并给每步设置退出点。",
          "Wenn ich eskalieren will, dann teile ich es in 2 reversible Schritte mit Exit-Punkten.",
          "If I want to escalate commitment, then I split it into 2 reversible steps with exits."
        ),
      },
      reasonTags,
    };
  }

  if (muOK && !omegaOK) {
    return {
      mode: "voice",
      style: "coach",
      title,
      lines: [
        pick(lang, "你更稳了（μ↓），但备选不足（Ω↑不够）。", "Stabiler (μ↓), aber zu wenig Optionen.", "More stable (μ↓), but optionality is limited."),
        pick(lang, "下一步不是更努力，而是多一条路。", "Nächster Schritt: eine zusätzliche Route.", "Next step: add one more route."),
      ],
      action: {
        label: pick(lang, "新增备选", "Backup hinzufügen", "Add a backup"),
        ifThen: pick(
          lang,
          "如果我只看到 1 个方案，那么我必须写出第 2 个“更差但可行”的 Plan B 才能行动。",
          "Wenn ich nur 1 Plan sehe, dann schreibe ich zwingend einen „schlechter aber machbaren“ Plan B.",
          "If I only see 1 plan, then I must write a viable Plan B before acting."
        ),
      },
      reasonTags,
    };
  }

  // 默认：Socratic（用问题把思维惯性显形）
  const qs = socraticQ(lang);
  return {
    mode: "voice",
    style: "socratic",
    title,
    lines: [
      pick(lang, "先不急着解释。回答 3 个问题。", "Keine Eile. Beantworte 3 Fragen.", "No rush. Answer 3 questions."),
      `1) ${qs[0]}`,
      `2) ${qs[1]}`,
      `3) ${qs[2]}`,
    ],
    action: {
      label: pick(lang, "写成一条 Reality Sentence", "Als Reality Sentence schreiben", "Write one Reality Sentence"),
      ifThen: pick(
        lang,
        "如果我写不出来一句话，那么我先不做大决定，只做信息补全。",
        "Wenn ich keinen Satz formulieren kann, dann keine große Entscheidung—nur Informationen ergänzen.",
        "If I can’t write one sentence, then no big decision—only fill missing info."
      ),
    },
    reasonTags,
  };
}

export type AdvisorMode =
  | "silent"
  | "gentle"
  | "stabilize";

export function computeAdvisorMode(input: {
  trajectory?: string;
  mu?: number;
  coherence?: number;
}): AdvisorMode {

  const { trajectory, mu = 0, coherence = 1 } = input;

  // lock-in risk
  if (trajectory === "lockin")
    return "stabilize";

  // high cognitive load
  if (mu > 0.75)
    return "gentle";

  // reality mismatch
  if (coherence < 0.45)
    return "gentle";

  return "silent";
}

