import Link from "next/link";
import { cookies, headers } from "next/headers";

type Lang = "en" | "de" | "zh";

function normalizeLang(v?: string | null): Lang {
  return v === "de" || v === "zh" ? v : "en";
}
async function pickLang(): Promise<Lang> {
  const c = await cookies();
  const fromCookie = normalizeLang(c.get("lang")?.value);
  if (fromCookie) return fromCookie;

  const accept = (await headers()).get("accept-language")?.toLowerCase() ?? "";
  if (accept.includes("de")) return "de";
  if (accept.includes("zh")) return "zh";
  return "en";
}

const COPY: Record<Lang, any> = {
  en: {
    title: "Prelude · Attention",
    sub: "Attention is not a wish. It can be hijacked, rented, or triggered.",
    blocks: [
      {
        h: "Common confusion",
        p: "What captures your attention is often not what you truly need. It may be novelty, threat, shame, outrage, or social pressure.",
      },
      {
        h: "A simple separation",
        p: "Ask: Is this attention coming from a signal (reality), or a trigger (emotion / narrative / identity risk)?",
      },
      {
        h: "Decision rule (quiet)",
        p: "If attention is dominated by triggers, irreversible decisions should not proceed.",
      },
    ],
    cta1: "Go to IRM-01",
    cta2: "Back to Mirror",
    back: "Back",
  },
  de: {
    title: "Prelude · Aufmerksamkeit",
    sub: "Aufmerksamkeit ist kein Wunsch. Sie kann gekapert, gemietet oder getriggert werden.",
    blocks: [
      {
        h: "Typische Verwechslung",
        p: "Was Aufmerksamkeit bindet, ist oft nicht das, was du wirklich brauchst. Es kann Neuheit, Bedrohung, Scham, Empörung oder sozialer Druck sein.",
      },
      {
        h: "Eine einfache Trennung",
        p: "Frage: Kommt diese Aufmerksamkeit aus einem Signal (Realität) oder aus einem Trigger (Emotion / Narrativ / Identitätsrisiko)?",
      },
      {
        h: "Leise Entscheidungsregel",
        p: "Wenn Trigger dominieren, sollte man keine irreversiblen Entscheidungen vorantreiben.",
      },
    ],
    cta1: "Zu IRM-01",
    cta2: "Zurück zu Mirror",
    back: "Zurück",
  },
  zh: {
    title: "前置模块 · 注意力",
    sub: "注意力不是愿望。它可能被劫持、被租用、被触发。",
    blocks: [
      {
        h: "常见混淆",
        p: "吸引你注意力的东西，往往并不是你真正需要的。它可能来自新奇、威胁、羞耻、愤怒或社交压力。",
      },
      {
        h: "一个简单分离法",
        p: "问自己：这是“信号（现实）”还是“触发器（情绪/叙事/身份风险）”？",
      },
      {
        h: "安静的决策规则",
        p: "当注意力被触发器主导时，不应推进不可逆决策。",
      },
    ],
    cta1: "进入 IRM-01",
    cta2: "返回 Mirror",
    back: "返回",
  },
};

export default async function Page() {
  const lang = await pickLang();
  const t = COPY[lang];

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
        <p className="opacity-80">{t.sub}</p>
      </header>

      <section className="grid gap-4">
        {t.blocks.map((b: any) => (
          <div key={b.h} className="rounded-xl border p-5 space-y-2">
            <div className="text-sm font-semibold">{b.h}</div>
            <p className="text-sm opacity-85">{b.p}</p>
          </div>
        ))}
      </section>

      <div className="flex gap-3 flex-wrap">
        <Link className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition" href="/mirror/irm-01">
          {t.cta1}
        </Link>
        <Link className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition" href="/mirror">
          {t.cta2}
        </Link>
      </div>
    </main>
  );
}

