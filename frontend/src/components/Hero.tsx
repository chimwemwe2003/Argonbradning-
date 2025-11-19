export function Hero() {
  return (
    <header className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-brand-navy via-brand-primary to-brand-deep py-20 px-8 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 text-center md:text-left">
        <p className="text-xs uppercase tracking-[0.4em] text-brand-amber">Brand + Engine + Story + Rhythm</p>
        <h1 className="text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
          A full-stack branding system built to prove outcomes in weeks, not quarters.
        </h1>
        <p className="text-lg text-white/80 md:text-xl">
          A living playbook fuses design, growth operations, content evidence, and pilot success into one experience.
          Every module ladders up to stockouts down and cash recovered.
        </p>
        <div className="flex flex-col gap-4 md:flex-row">
          <a
            href="#engine"
            className="rounded-full bg-brand-green px-8 py-4 text-center text-sm font-semibold uppercase tracking-wide text-brand-navy shadow-lg shadow-brand-green/40"
          >
            Explore the Engine
          </a>
          <a
            href="#story"
            className="rounded-full border border-white/60 px-8 py-4 text-center text-sm font-semibold uppercase tracking-wide text-white"
          >
            Download Case Assets
          </a>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 opacity-30 md:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,179,122,0.6),_transparent_60%)]" />
      </div>
    </header>
  );
}

