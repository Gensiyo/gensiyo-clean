// src/components/shared/Section.tsx
type SectionProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function Section({ title, description, children }: SectionProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="space-y-1">
        <h2 className="text-lg font-medium text-white">{title}</h2>
        {description ? <p className="text-sm text-white/60">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

