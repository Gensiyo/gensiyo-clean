// src/components/irm09/IRMTemplatePicker.tsx
import Link from "next/link";
import { getFeaturedIRM09Templates } from "@/lib/gen-invest/irm09Index";

export function IRMTemplatePicker({
  currentTemplate,
}: {
  currentTemplate: string;
}) {
  const templates = getFeaturedIRM09Templates();

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {templates.map((item) => {
        const active = item.slug === currentTemplate;
        return (
          <Link
            key={item.id}
            href={`/gen-invest/irm09?template=${item.slug}`}
            className={`rounded-2xl border p-4 transition ${
              active
                ? "border-cyan-400/40 bg-cyan-400/10"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
          >
            <div className="font-medium text-white">{item.title}</div>
            <p className="mt-2 text-sm text-white/65">{item.summary}</p>
          </Link>
        );
      })}
    </div>
  );
}

