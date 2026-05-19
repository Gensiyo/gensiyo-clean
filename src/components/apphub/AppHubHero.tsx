type AppHubHeroProps = {
  title: string;
  subtitle: string;
  userDisplayName: string;
};

export function AppHubHero({
  title,
  subtitle,
  userDisplayName,
}: AppHubHeroProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_45%),#0B1220] px-6 py-12">
      <div className="max-w-4xl">
        <div className="text-sm uppercase tracking-[0.18em] text-cyan-300/80">
          App
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-white/55">Welcome back, {userDisplayName}.</p>
        <p className="mt-4 max-w-3xl text-base leading-7 text-white/68 md:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

