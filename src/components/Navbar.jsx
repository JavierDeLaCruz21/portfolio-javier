import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import useTheme from '../hooks/useTheme.js';

const NAV_LINKS = [
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Educación', href: '#educacion' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1));

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Detecta el scroll para aplicar el fondo con blur y resaltar la sección visible.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      // Al llegar al final de la página, la última sección (Contacto) queda activa
      // aunque su inicio no alcance el umbral de referencia en pantallas altas.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      const reference = window.scrollY + 140;
      let current = '';

      SECTION_IDS.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;

        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= reference) current = id;
      });

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Cierra el menú móvil con la tecla Escape.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  // Cierra el panel móvil si la pantalla pasa a tamaño de escritorio.
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const elevated = scrolled || menuOpen;
  const isDark = theme === 'dark';

  const iconButtonClass =
    'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/70 text-slate-600 shadow-sm backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-sky-700 dark:border-night-line dark:bg-night-soft/60 dark:text-ink-muted dark:hover:border-accent/60 dark:hover:text-accent';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        elevated
          ? 'border-b border-slate-200/80 bg-white/80 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-night-line/70 dark:bg-night/80 dark:shadow-[0_10px_30px_-18px_rgba(0,0,0,0.7)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="container-x flex h-16 items-center justify-between gap-4 sm:h-[72px]"
      >
        {/* Logo */}
        <a
          href="#inicio"
          aria-label="Javier Sánchez, ir al inicio"
          onClick={() => setMenuOpen(false)}
          className="shrink-0 rounded-lg font-mono text-base font-semibold tracking-tight text-slate-900 transition-opacity hover:opacity-80 dark:text-ink sm:text-lg"
        >
          <span aria-hidden="true" className="text-accent">
            &lt;
          </span>
          <span className="whitespace-nowrap">Javier Sanchez</span>
          <span aria-hidden="true" className="text-accent">
            /&gt;
          </span>
        </a>

        {/* Enlaces de escritorio */}
        <div className="hidden flex-1 items-center justify-center gap-6 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-md text-sm font-medium transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:rounded-full after:bg-accent after:transition-all after:duration-300 ${
                  isActive
                    ? 'text-sky-700 after:w-full dark:text-accent'
                    : 'text-slate-600 after:w-0 hover:text-slate-900 hover:after:w-full dark:text-ink-muted dark:hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Acciones: tema y menú móvil */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
            title={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
            className={iconButtonClass}
          >
            {isDark ? (
              <Sun size={18} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            className={`${iconButtonClass} lg:hidden`}
          >
            {menuOpen ? (
              <X size={20} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Panel desplegable móvil */}
      {menuOpen && (
        <div
          id="menu-movil"
          className="border-t border-slate-200/70 bg-white/95 backdrop-blur-xl dark:border-night-line/60 dark:bg-night/95 lg:hidden"
        >
          <nav aria-label="Navegación móvil" className="container-x py-4">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.slice(1);

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-accent/10 text-sky-700 dark:bg-accent/10 dark:text-accent'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-ink-muted dark:hover:bg-night-soft dark:hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
