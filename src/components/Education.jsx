import { Award, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile.js';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

export default function Education() {
  const { education, certifications } = profile;

  return (
    <section
      id="educacion"
      className="section scroll-mt-20 border-y border-slate-200/70 bg-slate-50/70 dark:border-night-line/60 dark:bg-night-soft/30"
    >
      <div className="container-x">
        <Reveal>
          <SectionTitle eyebrow="04" title="Educación y certificaciones" />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-8 xl:gap-10">
          {/* Formación académica */}
          <div>
            <Reveal delay={80}>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-sky-700 dark:text-accent">
                  <GraduationCap size={22} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-ink sm:text-xl">
                  Formación académica
                </h3>
              </div>
            </Reveal>

            <ul className="mt-5 space-y-4">
              {education.map((item, index) => (
                <li key={`${item.institution}-${item.degree}`}>
                  <Reveal delay={140 + index * 90}>
                    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 dark:border-night-line/70 dark:bg-night-card/50 dark:hover:border-accent/40 sm:p-6">
                      {/* Barra accent que aparece al pasar el cursor */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1 bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />

                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <div className="min-w-0">
                          <h4 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-ink">
                            {item.degree}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-ink-muted">
                            {item.institution}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-medium text-sky-700 dark:text-accent sm:pt-1">
                          {item.period}
                        </span>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          {/* Certificaciones */}
          <div>
            <Reveal delay={120}>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-sky-700 dark:text-accent">
                  <Award size={22} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-ink sm:text-xl">
                  Certificaciones
                </h3>
              </div>
            </Reveal>

            <ul className="mt-5 space-y-4">
              {certifications.map((item, index) => (
                <li key={`${item.name}-${item.year}`}>
                  <Reveal delay={180 + index * 90}>
                    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 dark:border-night-line/70 dark:bg-night-card/50 dark:hover:border-accent/40 sm:p-6">
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1 bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />

                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <div className="min-w-0">
                          <h4 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-ink">
                            {item.name}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-ink-muted">
                            {item.institution}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-medium text-sky-700 dark:text-accent sm:pt-1">
                          {item.year}
                        </span>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
