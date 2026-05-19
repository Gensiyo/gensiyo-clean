// src/components/shared/ActionCard.tsx
import Link from "next/link";

type ActionCardProps = {
  title: string;
  message: string;
  target?: string;
};

export function ActionCard({ title, message, target }: ActionCardProps) {
  const content = (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
      <div className="font-medium text-white">{title}</div>
      <p className="mt-2 text-sm text-white/65">{message}</p>
    </div>
  );

  return target ? <Link href={target}>{content}</Link> : content;
}

