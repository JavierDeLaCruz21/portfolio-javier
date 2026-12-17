import { Briefcase } from 'lucide-react';
import { profile } from '../data/profile.js';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

export default function Experience() {
  return (
    <section id="experiencia" className="section scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <SectionTitle eyebrow="03" title="Experiencia laboral" />
        </Reveal>

        {/* Línea vertical del timeline dibujada con un pseudo-elemento */}
        <ol className="relative mt-10 space-y-6 before:absolute before:bottom-8 before:left-[6px] before:top-8 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-accent before:via-slate-200 before:to-slate-200/30 dark:before:via-night-line dark:before:to-night-line/20 sm:mt-12 sm:space-y-8">
          {profile.experience.map((job, index) => (
            <li key={`${job.company}-${job.period}`} className="relative pl-9 sm:pl-12">
              {/* Punto accent del timeline */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-7 h-3.5 w-3.5 rounded-full bg-accent shadow-[0_0_0_4px_rgba(56,189,248,0.18)] ring-1 ring-accent/40"
              />

              <Reveal delay={index * 110}>
                <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10 dark:border-night-line/70 dark:bg-night-card/50 dark:hover:border-accent/40 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold leading-snug text-slate-900 dark:text-ink">
                        {job.role}
                      </h3>
                      <p className="mt-2 flex items-start gap-2 text-sm font-medium text-sky-700 dark:text-accent sm:items-center">
                        <Briefcase
                          size={16}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 sm:mt-0"
                        />
                        <span>{job.company}</span>
                      </p>
                    </div>

                    <span className="chip w-fit shrink-0 items-center border-accent/25 bg-accent/5 font-mono text-[11px] text-sky-700 dark:border-accent/25 dark:bg-accent/10 dark:text-accent sm:text-xs">
                      {job.period}
                    </span>
                  </div>

                  <ul className="mt-5 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-600 marker:text-accent dark:text-ink-muted sm:text-[15px]">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="pl-1.5">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
