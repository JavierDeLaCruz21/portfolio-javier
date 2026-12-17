import { profile } from '../data/profile.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/70 bg-white dark:border-night-line/60 dark:bg-night">
      <div className="container-x py-8 text-center">
        <p className="text-sm text-slate-500 dark:text-ink-muted">
          © {year} {profile.shortName}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
