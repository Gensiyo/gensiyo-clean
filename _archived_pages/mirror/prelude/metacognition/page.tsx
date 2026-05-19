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
    title: "Prelude · Metacognition",
    sub: "Before deciding, notice how your thinking is being shaped.",
    bullets: [
      "Do I confuse speed with certainty?",
      "Am I defending identity rather than assessing reality?",
      "Am I outsourcing judgment to narratives, authority, or group emotion?",
      "What would I think if I had to bear the full downside personally?",
    ],
    lines: [
      "Metacognition is not self-analysis.",
      "It is decision hygiene: seeing the frame before acting inside it.",
    ],
    cta1: "Next: Attention",
    cta2: "Go to IRM-01",
    back: "Back to Mirror",
  },
  de: {
    title: "Prelude · Metakognition",
    sub: "Bevor du entscheidest: Erkenne, wie dein Denken gerahmt wird.",
    bullets: [
      "Verwechsele ich Tempo mit Gewissheit?",
      "Verteidige ich Identität statt Realität zu prüfen?",
      "Lagere ich Urteil an Narrative, Autorität oder Gruppenemotionen aus?",
      "Was würde ich denken, wenn ich das volle Risiko selbst tragen müsste?",
    ],
    lines: [
      "Metakognition ist keine Selbsttherapie.",
      "Sie ist Entscheidungs-Hygiene: den Rahmen sehen, bevor man in ihm handelt.",
    ],
    cta1: "Weiter: Aufmerksamkeit",
    cta2: "Zu IRM-01",
    back: "Zurück zu Mirror",
  },
  zh: {
    title: "前置模块 · 元认知",
    sub: "在做决定前，先看见「我的思维正在被什么塑形」。",
    bullets: [
      "我是否把“速度”当作“确定性”？",
      "我是在捍卫身份/立场，还是在评估现实？",
      "我是否把判断外包给叙事、权威或群体情绪？",
      "如果我要承担全部下行后果，我还会这么想吗？",
    ],
    lines: [
      "元认知不是自我剖析。",
      "它是一种决策卫生：先看见框架，再在框架内行动。",
    ],
    cta1: "下一步：注意力",
    cta2: "进入 IRM-01",
    back: "返回 Mirror",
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

      <section className="rounded-xl border p-5 space-y-3">
        <ul className="list-disc pl-5 space-y-2 text-sm opacity-85">
          {t.bullets.map((x: string) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-2 text-sm opacity-85">
        {t.lines.map((x: string) => (
          <p key={x}>{x}</p>
        ))}
      </section>

      <div className="flex gap-3 flex-wrap">
        <Link className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition" href="/mirror/prelude/attention">
          {t.cta1}
        </Link>
        <Link className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition" href="/mirror/irm-01">
          {t.cta2}
        </Link>
        <Link className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition" href="/mirror">
          {t.back}
        </Link>
      </div>
    </main>
  );
}

