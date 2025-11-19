import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  background?: 'light' | 'dark';
  children: ReactNode;
};

export function Section({ id, eyebrow, title, description, background = 'light', children }: SectionProps) {
  const base =
    background === 'dark'
      ? 'bg-slate-950 text-white'
      : 'bg-white text-slate-900 shadow-md shadow-slate-100';

  return (
    <section id={id} className="scroll-mt-20">
      <div className={`rounded-3xl px-8 py-12 md:px-12 md:py-16 ${base}`}>
        <div className="flex flex-col gap-4 pb-10 border-b border-white/10">
          <p className="text-xs tracking-[0.3em] uppercase text-brand-amber">{eyebrow}</p>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>
              <p className="mt-4 max-w-2xl text-base text-slate-600 md:text-lg dark:text-slate-200">
                {description}
              </p>
            </div>
          </div>
        </div>
        <div className="pt-10">{children}</div>
      </div>
    </section>
  );
}

