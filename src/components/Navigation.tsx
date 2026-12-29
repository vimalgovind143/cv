'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';
import { openCommandMenu } from './command-menu';

const navLinks = [
  { href: '/projects', label: 'Work' },
  { href: '/blog', label: 'Writing' },
  { href: '/about', label: 'CV' },
  { href: '/#contact', label: 'Contact' },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <header className="l-row site-header print:hidden">
      <Link href="/" className="font-semibold">
        Vimal Govind
      </Link>
      <nav aria-label="Main">
        {navLinks.map(({ href, label }) => {
          const isCurrent = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className="l-link"
              aria-current={isCurrent ? (pathname === href ? 'page' : 'true') : undefined}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="l-fig">
        <button type="button" onClick={openCommandMenu} title="Search the site (Cmd or Ctrl + J)">
          Search
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
}
