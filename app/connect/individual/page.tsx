"use client";

// app/connect/individual/page.tsx
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Post = {
  id: string;
  createdAt: string;
  title: string;
  body: string;
  source?: "individual" | "board";
};


const ALLOW_KEY = "gensiyo.connect.allowed";

export default function ConnectBoardPage() {
  const router = useRouter();

  useEffect(() => {
    const ok = sessionStorage.getItem(ALLOW_KEY) === "1";
if (!ok) router.replace("/connect/rules?next=/connect/individual");

  // ...其余保持不变
}
const BOARD_KEY = "gensiyo.connect.board.v0";
const DRAFT_KEY = "gensiyo.connect.individual.draft.v0";
const ALLOW_KEY = "gensiyo.connect.allowed";

function loadBoard(): Post[] {
  try {
    const raw = localStorage.getItem(BOARD_KEY);
    return raw ? (JSON.parse(raw) as Post[]) : [];
  } catch {
    return [];
  }
}

function saveBoard(posts: Post[]) {
  localStorage.setItem(BOARD_KEY, JSON.stringify(posts));
}

function loadDraft(): { title: string; body: string } {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as { title: string; body: string }) : { title: "", body: "" };
  } catch {
    return { title: "", body: "" };
  }
}

function saveDraft(d: { title: string; body: string }) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
}

export default function ConnectIndividualPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [savedAt, setSavedAt] = useState<string | null>(null);

  // ✅ Rules gate：未同意则跳转
  useEffect(() => {
    const ok = sessionStorage.getItem(ALLOW_KEY);
    if (!ok) router.replace("/connect/rules");
  }, [router]);

  // load draft on mount
  useEffect(() => {
    const d = loadDraft();
    setTitle(d.title);
    setBody(d.body);
  }, []);

  // autosave draft (debounced-like)
  useEffect(() => {
    const t = setTimeout(() => {
      saveDraft({ title, body });
      setSavedAt(new Date().toISOString());
    }, 400);
    return () => clearTimeout(t);
  }, [title, body]);

  const canPublish = useMemo(
    () => title.trim().length > 0 && body.trim().length > 0,
    [title, body]
  );

  function clearDraft() {
    setTitle("");
    setBody("");
    saveDraft({ title: "", body: "" });
    setSavedAt(new Date().toISOString());
  }

  function publishToBoard() {
    if (!canPublish) return;

    const p: Post = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      title: title.trim(),
      body: body.trim(),
      source: "individual",
    };

    const board = loadBoard();
    const next = [p, ...board];
    saveBoard(next);

    // 发布后：清空草稿并跳转 board
    clearDraft();
    router.push("/connect/board");
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Connect · Individual</h1>
        <p className="opacity-80">
          Personal reflection space. Draft calmly, then publish to the Board when ready.
        </p>

        <div className="text-sm opacity-75">
          <Link className="underline underline-offset-4" href="/connect">
            Back to Connect
          </Link>
          {" · "}
          <Link className="underline underline-offset-4" href="/connect/rules">
            Rules
          </Link>
          {" · "}
          <Link className="underline underline-offset-4" href="/connect/board">
            Board
          </Link>
        </div>
      </header>

      <section className="rounded-lg border p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-base font-medium">Draft</h2>
          <div className="text-xs opacity-60">
            {savedAt ? `Autosaved: ${new Date(savedAt).toLocaleString()}` : "Autosave enabled"}
          </div>
        </div>

        <input
          className="w-full rounded-md border px-3 py-2 text-sm bg-transparent"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full min-h-[220px] rounded-md border px-3 py-2 text-sm bg-transparent"
          placeholder="Write calmly. Facts first. Avoid coercion. Preserve reversibility."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={publishToBoard}
            disabled={!canPublish}
            className="w-full rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition disabled:opacity-50"
          >
            Publish to Board
          </button>

          <button
            type="button"
            onClick={clearDraft}
            className="w-full rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            Clear draft
          </button>
        </div>

        <p className="text-xs opacity-60 leading-relaxed">
          Local-only V0: draft & posts are stored in your browser (no server, no DB).
        </p>
      </section>
    </main>
  );
}

