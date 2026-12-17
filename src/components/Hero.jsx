import { useState } from 'react';
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile.js';
import Reveal from './Reveal.jsx';

// Iniciales para el avatar de respaldo cuando la imagen no está disponible.
const initials = profile.shortName
  .split(' ')
  .filter(Boolean)
  .map((part) => part[0])
  .slice(0, 2)
  .join('')
  .toUpperCase();

// Solo se muestran las redes sociales que tengan una URL configurada.
const socialLinks = [
  { label: 'GitHub', url: profile.socials.github, Icon: Github },
  { label: 'LinkedIn', url: profile.socials.linkedin, Icon: Linkedin },
].filter((social) => Boolean(social.url));

export default function Hero() {
  const [avatarError, setAvatarError] = useState(false);

  const outlineButtonClass =
    'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/60 px-4 py-3 text-sm font-semibold text-slate-700 backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-sky-700 dark:border-night-line dark:bg-night-soft/40 dark:text-ink dark:hover:border-accent dark:hover:text-accent sm:px-5';

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      {/* Fondo decorativo: rejilla tenue, halo radial y blobs con blur accent */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(56,189,248,0.18),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)] [-webkit-mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl dark:bg-accent/15 sm:h-96 sm:w-96" />
        <div className="absolute -right-24 bottom-4 h-72 w-72 rounded-full bg-accent-soft/25 blur-3xl dark:bg-accent-soft/10 sm:h-96 sm:w-96" />
      </div>

      <div className="container-x w-full">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12">
          {/* Columna de texto */}
          <Reveal>
            <p className="font-mono text-sm font-medium tracking-wide text-sky-700 dark:text-accent sm:text-base">
              Hola, soy
            </p>

            <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-ink sm:text-5xl md:text-[2.5rem] lg:text-5xl xl:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-5 text-balance text-lg font-medium leading-snug text-slate-700 dark:text-ink sm:text-xl">
              {profile.role}
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-ink-muted sm:text-base">
              {profile.subtitle}
            </p>
            <p className="mt-4 flex items-start gap-2 text-sm text-slate-500 dark:text-ink-muted">
              <MapPin
                size={16}
                className="mt-0.5 shrink-0 text-sky-700 dark:text-accent"
                aria-hidden="true"
              />
              <span>{profile.location}</span>
            </p>

            {/* Llamadas a la acción */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#proyectos"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-night shadow-lg shadow-accent/20 transition duration-200 hover:-translate-y-0.5 hover:bg-accent-soft hover:shadow-accent/30 sm:px-5"
              >
                Ver proyectos
                <ArrowDown
                  size={16}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href={profile.cv}
                download="cv-javier-sanchez.pdf"
                className={outlineButtonClass}
              >
                <Download size={16} strokeWidth={2.2} aria-hidden="true" />
                Descargar CV
              </a>

              <a href="#contacto" className={outlineButtonClass}>
                <Mail size={16} strokeWidth={2.2} aria-hidden="true" />
                Contacto
              </a>
            </div>

            {/* Redes sociales: solo aparecen si tienen URL */}
            {socialLinks.length > 0 && (
              <div className="mt-7 flex items-center gap-2.5">
                {socialLinks.map(({ label, url, Icon }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${label} de ${profile.shortName}`}
                    title={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/60 text-slate-600 backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-sky-700 dark:border-night-line dark:bg-night-soft/40 dark:text-ink-muted dark:hover:border-accent/60 dark:hover:text-accent"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </Reveal>

          {/* Columna de la fotografía */}
          <Reveal delay={160} className="flex justify-center">
            <div className="relative mb-4">
              {/* Resplandor accent detrás de la foto */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/35 blur-3xl sm:h-80 sm:w-80"
              />

              {/* Anillo decorativo discontinuo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full border border-dashed border-accent/35 sm:-inset-6"
              />

              {/* Puntos decorativos */}
              <span
                aria-hidden="true"
                className="absolute -right-5 top-5 z-10 h-3 w-3 rounded-full bg-accent-soft shadow-[0_0_18px_rgba(34,211,238,0.85)] sm:-right-7 sm:top-7"
              />
              <span
                aria-hidden="true"
                className="absolute -left-4 bottom-10 z-10 h-2 w-2 rounded-full bg-accent/80 sm:-left-6"
              />

              {/* Avatar con fallback a iniciales si /avatar.png no existe */}
              <div className="relative h-52 w-52 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-[0_0_60px_-12px_rgba(56,189,248,0.55)] ring-1 ring-slate-200/80 dark:border-night-line dark:bg-night-card dark:ring-accent/20 sm:h-64 sm:w-64">
                {avatarError ? (
                  <div
                    role="img"
                    aria-label={`Avatar no disponible. Iniciales de ${profile.name}: ${initials}`}
                    className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-100 via-white to-cyan-100 dark:from-night-card dark:via-night-soft dark:to-accent/20"
                  >
                    <span className="font-display text-5xl font-bold tracking-tight text-slate-800 dark:text-ink">
                      {initials}
                    </span>
                    <span className="mt-1.5 font-mono text-[11px] tracking-[0.2em] text-sky-700 dark:text-accent">
                      &lt;/&gt;
                    </span>
                  </div>
                ) : (
                  <img
                    src={profile.avatar}
                    alt={`Retrato de ${profile.name}`}
                    onError={() => setAvatarError(true)}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>

              {/* Insignia inferior */}
              <div className="absolute -bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-slate-200/80 bg-white/95 px-4 py-1.5 font-mono text-[11px] font-medium text-slate-600 shadow-lg shadow-slate-900/5 backdrop-blur dark:border-night-line dark:bg-night-card/95 dark:text-ink-muted">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Frontend &amp; Soporte TI
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
