import { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-6 py-14 md:px-10 md:py-20">
      <div className="mb-8 space-y-2 md:mb-10">
        <h2 className="text-2xl font-light tracking-[0.2em] text-stone-100 md:text-3xl">{title}</h2>
        {subtitle ? <p className="max-w-2xl text-sm text-stone-400 md:text-base">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}