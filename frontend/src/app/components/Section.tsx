import { ReactNode } from "react";

type SectionProps = {
  id?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section
      id={id}
      className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-24"
    >
      {/* EN: Section header (title + optional subtitle). */}
      {/* PL: Nagłówek sekcji (tytuł + opcjonalny opis). */}
      <div className="mb-10 space-y-3 text-center md:mb-14">
        <h2 className="text-xl font-light uppercase tracking-[0.28em] text-stone-100 md:text-2xl">
          {title}
        </h2>

        {subtitle ? (
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-stone-400 md:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>

      {/* EN: Section content. */}
      {/* PL: Zawartość sekcji. */}
      {children}
    </section>
  );
}