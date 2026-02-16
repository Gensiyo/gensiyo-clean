"use client";

// app/connect/board/page.tsx
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Post = {
  id: string;
  createdAt: string;
  title: string;
  body: string;
};

const STORAGE_KEY = "gensiyo.connect.board.v0";

function loadPosts(): Post[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Post[]) : [];
  } catch {
    return [];
  }
}

function savePosts(posts: Post[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export default function ConnectBoardPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    setPosts(loadPosts());
  }, []);

  const canPost = useMemo(
    () => title.trim().length > 0 && body.trim().length > 0,
    [title, body]
  );

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canPost) return;

    const p: Post = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      title: title.trim(),
      body: body.trim(),
    };

    const next = [p, ...posts];
    setPosts(next);
    savePosts(next);
    setTitle("");
    setBody("");
  }

  function remove(id: string) {
    const next = posts.filter((p) => p.id !== id);
    setPosts(next);
    savePosts(next);
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Connect · Board
        </h1>
        <p className="opacity-80">
          Local-only V0 demo. Posts live in your browser.
        </p>
      </header>

      {/* New post */}
      <section className="rounded-lg border p-6 space-y-4">
        <h2 className="text-base font-medium">New post</h2>
        <form onSubmit={onSubmit} className="space-y-3">
          <input
            className="w-full rounded-md border px-3 py-2 text-sm bg-transparent"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="w-full min-h-[140px] rounded-md border px-3 py-2 text-sm bg-transparent"
            placeholder="Write calmly. Facts first. No coercion."
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <button
            type="submit"
            disabled={!canPost}
            className="w-full rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition disabled:opacity-50"
          >
            Publish (local)
          </button>
        </form>
      </section>

      {/* Posts */}
      <section className="space-y-3">
        <h2 className="text-base font-medium">Posts</h2>

        {posts.length === 0 ? (
          <p className="opacity-70 text-sm">No posts yet.</p>
        ) : (
          <div className="space-y-3">
            {posts.map((p) => (
              <article
                key={p.id}
                className="rounded-lg border p-5 space-y-2"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-medium">{p.title}</h3>
                    <p className="text-xs opacity-60">
                      {new Date(p.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => remove(p.id)}
                    className="text-xs opacity-70 hover:opacity-100 border rounded px-2 py-1"
                  >
                    Delete
                  </button>
                </div>
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {p.body}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="text-sm opacity-75">
        <Link className="underline underline-offset-4" href="/connect">
          Back to Connect
        </Link>
        {" · "}
        <Link className="underline underline-offset-4" href="/">
          Home
        </Link>
      </div>
    </main>
  );
}

