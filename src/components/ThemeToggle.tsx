'use client';

import { useTheme } from 'next-themes';

/** Both labels are in the HTML; the theme class picks one, so nothing waits for hydration. */
export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button type="button" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
      <span className="dark:hidden">Dark mode</span>
      <span className="hidden dark:inline">Light mode</span>
    </button>
  );
}
