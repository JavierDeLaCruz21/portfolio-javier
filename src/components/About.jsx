import { Heart, Languages, Quote } from 'lucide-react';
import { profile } from '../data/profile.js';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

export default function About() {
  const { about, values, languages } = profile;

  return (
    <section
      id="sobre-mi"
      className="section scroll-mt-20 border-y border-slate-200/70 bg-slate-50/70 dark:border-night-line/60 dark:bg-night-soft/30"
    >
      <div className="container-x">
        <Reveal>
          <SectionTitle eyebrow="01" title="Sobre mí" />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
          {/* Texto de presentación */}
          <Reveal delay={80} className="h-full">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-night-line/70 dark:bg-night-card/50 sm:p-8">
              <Quote
                size={80}
                strokeWidth={1.1}
                aria-hidden="true"
                className="absolute -right-2 -top-2 text-sky-100 dark:text-accent/10"
              />

              <p className="relative text-pretty text-base leading-relaxed text-slate-600 dark:text-ink-muted sm:text-lg sm:leading-8">
                {about}
              </p>

              <div className="relative mt-6 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-accent" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-ink-muted">
                  Perfil profesional
                </span>
              </div>
            </div>
          </Reveal>

          {/* Valores e idiomas */}
          <div className="flex flex-col gap-6">
            <Reveal delay={160}>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-night-line/70 dark:bg-night-card/50">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-sky-700 dark:text-accent">
                    <Heart size={18} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-ink sm:text-lg">
                    Valores
                  </h3>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {values.map((value) => (
                    <li key={value}>
                      <span className="chip border-sky-200 bg-sky-50 text-sky-800 dark:border-accent/25 dark:bg-accent/10 dark:text-accent">
                        {value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={220} className="flex-1">
              <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-night-line/70 dark:bg-night-card/50">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-sky-700 dark:text-accent">
                    <Languages size={18} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-ink sm:text-lg">
                    Idiomas
                  </h3>
                </div>

                <ul className="mt-4 space-y-3">
                  {languages.map((language) => (
                    <li
                      key={language.name}
                      className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0 dark:border-night-line/50"
                    >
                      <span className="text-sm font-medium text-slate-700 dark:text-ink">
                        {language.name}
                      </span>
                      <span className="font-mono text-xs font-medium text-sky-700 dark:text-accent">
                        {language.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
