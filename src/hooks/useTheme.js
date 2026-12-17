import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

// Lee el tema guardado. Si no existe o no es válido, usa "dark" por defecto.
function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : 'dark';
  } catch {
    // localStorage puede no estar disponible (modo privado, permisos, etc.).
    return 'dark';
  }
}

/**
 * Hook para gestionar el tema claro/oscuro.
 * - Persiste la preferencia en localStorage con la clave "theme".
 * - Aplica o quita la clase "dark" en <html>.
 * Devuelve { theme, toggle }.
 */
export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark';

    root.classList.toggle('dark', isDark);

    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Si no se puede persistir, el tema sigue funcionando durante la sesión.
    }
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggle };
}

export default useTheme;
