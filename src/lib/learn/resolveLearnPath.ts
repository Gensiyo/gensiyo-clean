// src/lib/learn/resolveLearnPath.ts
export function resolveLearnMarkdownPath(parts: string[], lang: "en" | "de" | "zh") {
  // /learn -> src/content/learn/index.{lang}.md
  if (!parts.length) return `src/content/learn/index.${lang}.md`;

  // /learn/biases -> src/content/learn/biases/index.{lang}.md
  // /learn/foundations/irreversible-harm -> src/content/learn/foundations/irreversible-harm.{lang}.md
  const last = parts[parts.length - 1];
  const base = `src/content/learn/${parts.join("/")}`;

  // 约定：如果最后一段是 index，就直接 index.{lang}.md
  // 更常见：目录页用 index.{lang}.md，文章页用 slug.{lang}.md
  // 这里用“先尝试文章页，再尝试目录页”的策略：
  return `${base}.${lang}.md`;
}

