/**
 * Encabezado reutilizable para las secciones.
 *
 * Props:
 * - eyebrow: numeración corta tipo "01".
 * - title: título de la sección.
 */
export default function SectionTitle({ eyebrow, title }) {
  return (
    <div>
      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-sky-700 dark:text-accent sm:text-sm">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-ink sm:text-4xl">
        {title}
      </h2>
      <span aria-hidden="true" className="mt-5 block h-1 w-12 rounded-full bg-accent" />
    </div>
  );
}
