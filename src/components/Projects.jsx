import { useState } from 'react';
import { Code2, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects.js';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

const ALL_TECH = 'Todos';

// Tecnologías únicas extraídas de los proyectos, conservando el orden de aparición.
const TECHNOLOGIES = Array.from(new Set(projects.flatMap((project) => project.tech)));
const FILTERS = [ALL_TECH, ...TECHNOLOGIES];

/**
 * Galería del proyecto: imagen principal con fallback visual (degradado + icono + rejilla)
 * y miniaturas para cambiar de captura.
 */
function ProjectMedia({ project }) {
  const images =
    project.gallery?.length > 0
      ? project.gallery
      : [{ src: project.image, alt: `Vista previa de ${project.title}` }];

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState({});

  const activeImage = images[activeIndex] ?? images[0];
  const activeFailed = Boolean(failedImages[activeImage.src]);

  const markFailed = (src) => {
    setFailedImages((previous) => ({ ...previous, [src]: true }));
  };

  return (
    <div className="overflow-hidden bg-slate-100 dark:bg-night-soft">
      <div className="relative aspect-video overflow-hidden">
        {activeFailed ? (
          <div
            role="img"
            aria-label={`Vista previa no disponible de ${project.title}`}
            className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-sky-100 via-slate-100 to-cyan-100 transition-transform duration-500 ease-out group-hover:scale-105 dark:from-night-card dark:via-night-soft dark:to-accent/20"
          >
            {/* Rejilla decorativa del fallback */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(56, 189, 248, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.2) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
              }}
            />

            <div className="relative flex flex-col items-center gap-2.5 px-4 text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-white/75 text-sky-700 shadow-lg shadow-accent/10 dark:bg-night/50 dark:text-accent">
                <Code2 size={24} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="line-clamp-2 max-w-[220px] font-mono text-[11px] font-medium text-slate-600 dark:text-ink-muted">
                {project.title}
              </span>
            </div>
          </div>
        ) : (
          <img
            key={activeImage.src}
            src={activeImage.src}
            alt={activeImage.alt}
            loading="lazy"
            decoding="async"
            onError={() => markFailed(activeImage.src)}
            className={`h-full w-full object-cover ${
              activeImage.position ?? 'object-center'
            } transition-transform duration-500 ease-out group-hover:scale-105`}
          />
        )}

        {/* Degradado inferior para integrar la imagen con la tarjeta */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/45 via-transparent to-transparent opacity-70"
        />
      </div>

      {images.length > 1 && (
        <div
          role="group"
          aria-label={`Capturas de ${project.title}`}
          className="flex gap-2 border-t border-slate-200/80 bg-white/95 p-2.5 dark:border-night-line/70 dark:bg-night/95"
        >
          {images.map((image, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ver captura ${index + 1} de ${images.length}: ${image.alt}`}
                aria-pressed={isActive}
                className={`relative aspect-video flex-1 cursor-pointer overflow-hidden rounded-md border-2 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-night ${
                  isActive
                    ? 'border-accent shadow-sm shadow-accent/30'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                {failedImages[image.src] ? (
                  <span className="flex h-full w-full items-center justify-center bg-slate-200 text-slate-500 dark:bg-night-soft dark:text-ink-muted">
                    <Code2 size={14} aria-hidden="true" />
                  </span>
                ) : (
                  <img
                    src={image.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => markFailed(image.src)}
                    className={`h-full w-full object-cover ${image.position ?? 'object-center'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState(ALL_TECH);

  const filteredProjects =
    filter === ALL_TECH ? projects : projects.filter((project) => project.tech.includes(filter));

  return (
    <section id="proyectos" className="section scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <SectionTitle eyebrow="05" title="Proyectos" />
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 dark:text-ink-muted sm:text-lg">
            Una muestra de lo que puedo construir: interfaces claras, funcionales y enfocadas en
            la experiencia de usuario. Filtra por tecnología para explorar.
          </p>
        </Reveal>

        {/* Filtros por tecnología */}
        <Reveal delay={120}>
          <div
            role="group"
            aria-label="Filtrar proyectos por tecnología"
            className="mt-7 flex flex-wrap gap-2"
          >
            {FILTERS.map((tech) => {
              const isActive = filter === tech;

              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setFilter(tech)}
                  aria-pressed={isActive}
                  className={`chip cursor-pointer items-center px-4 py-2 transition-all duration-200 ${
                    isActive
                      ? 'border-accent bg-accent text-night shadow-md shadow-accent/25'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-accent/60 hover:text-sky-700 dark:border-night-line dark:bg-night-soft/40 dark:text-ink-muted dark:hover:border-accent/50 dark:hover:text-accent'
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Rejilla de proyectos */}
        {filteredProjects.length > 0 ? (
          <div
            className={
              filteredProjects.length === 1
                ? 'mx-auto mt-8 grid max-w-2xl gap-6'
                : 'mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
            }
          >
            {filteredProjects.map((project, index) => {
              const hasDemo = Boolean(project.demo) && project.demo !== '#';
              const hasRepo = Boolean(project.repo) && project.repo !== '#';

              return (
                <Reveal key={project.id} delay={index * 80} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10 dark:border-night-line/70 dark:bg-night-card/50 dark:hover:border-accent/40">
                    <ProjectMedia project={project} />

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-ink">
                        {project.title}
                      </h3>

                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-ink-muted">
                        {project.description}
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologías utilizadas">
                        {project.tech.map((tech) => (
                          <li key={tech}>
                            <span className="chip border-slate-200 bg-slate-50 px-2.5 text-[11px] text-slate-600 dark:border-night-line dark:bg-night-soft/60 dark:text-ink-muted">
                              {tech}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* Los enlaces solo se muestran si no son placeholders "#" */}
                      {(hasDemo || hasRepo) && (
                        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 dark:border-night-line/60">
                          {hasDemo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900 dark:text-accent dark:hover:text-accent-soft"
                            >
                              <ExternalLink size={16} strokeWidth={2} aria-hidden="true" />
                              Demo
                            </a>
                          )}

                          {hasRepo && (
                            <a
                              href={project.repo}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900 dark:text-accent dark:hover:text-accent-soft"
                            >
                              <Github size={16} strokeWidth={2} aria-hidden="true" />
                              Código
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-night-line dark:text-ink-muted">
            No hay proyectos para la tecnología seleccionada.
          </p>
        )}
      </div>
    </section>
  );
}
