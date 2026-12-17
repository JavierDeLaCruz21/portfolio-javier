import { Cloud, Code2, Server } from 'lucide-react';
import { skillGroups } from '../data/skills.js';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

// Mapeo entre el campo "icon" de los datos y los componentes de lucide-react.
const ICONS = {
  code: Code2,
  cloud: Cloud,
  server: Server,
};

export default function Skills() {
  return (
    <section id="habilidades" className="section scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <SectionTitle eyebrow="02" title="Habilidades" />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = ICONS[group.icon] ?? Code2;

            return (
              <Reveal key={group.title} delay={index * 90} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 dark:border-night-line/70 dark:bg-night-card/50 dark:hover:border-accent/40">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-sky-700 transition-colors duration-300 group-hover:bg-accent/25 dark:text-accent">
                      <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-ink">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span className="chip border-slate-200 bg-slate-50 text-slate-600 dark:border-night-line dark:bg-night-soft/60 dark:text-ink-muted">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
