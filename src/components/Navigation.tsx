'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Command, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { SiteStyleToggle } from './SiteStyleToggle';
import { openCommandMenu } from './command-menu';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'Resume' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMac(
      typeof navigator !== 'undefined' &&
        /Mac|iPod|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
    );
  }, []);

  return (
    <nav className="site-navigation border-border/50 bg-background/88 sticky top-0 z-50 border-b backdrop-blur-xl print:hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex min-h-11 shrink-0 items-center gap-2 font-mono text-sm font-semibold"
          >
            <span className="border-neon-green/40 bg-neon-green/10 text-neon-green flex h-7 w-7 items-center justify-center rounded-md border">
              VG
            </span>
            <span className="site-wordmark text-foreground">hellovg.sys</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-md px-3 py-2 font-mono text-sm transition-colors ${
                    isActive
                      ? 'bg-muted text-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Quick Command Menu Trigger */}
            <button
              type="button"
              onClick={openCommandMenu}
              className="border-border text-muted-foreground hover:border-neon-green/60 hover:text-foreground flex h-11 items-center gap-2 rounded-md border px-2.5 font-mono text-xs transition-colors"
              aria-label="Open command palette (Cmd+J or Ctrl+J)"
              title="Open command palette (Cmd+J or Ctrl+J)"
            >
              <Command className="text-muted-foreground h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-muted-foreground text-[11px]">Search</span>
              <kbd className="border-border bg-muted text-muted-foreground pointer-events-none inline-flex h-5 items-center gap-0.5 rounded border px-1.5 font-mono text-[10px] font-medium select-none">
                <span>{isMac ? '⌘' : 'Ctrl'}</span>
                <span>J</span>
              </kbd>
            </button>

            {/* 80s CRT vs Modern Terminal Style Toggle */}
            <SiteStyleToggle />

            {/* Light / Dark / System Theme Toggle */}
            <ThemeToggle />
          </div>

          {/* Mobile: command + style toggle + theme toggle + hamburger */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={openCommandMenu}
              className="border-border text-muted-foreground hover:border-neon-green/60 hover:text-neon-green flex h-11 w-11 items-center justify-center rounded-md border transition-colors"
              aria-label="Open command palette"
              title="Open command palette"
            >
              <Command className="h-4 w-4" aria-hidden="true" />
            </button>
            <SiteStyleToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted-foreground hover:text-foreground flex h-11 w-11 items-center justify-center rounded-md transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-navigation" className="border-border/40 border-t py-3 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex min-h-11 items-center rounded-md px-2 font-mono text-sm transition-colors ${
                    pathname === link.href
                      ? 'bg-muted/40 text-neon-green font-semibold'
                      : 'text-muted-foreground hover:bg-muted/30 hover:text-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  openCommandMenu();
                }}
                className="text-muted-foreground hover:bg-muted/30 hover:text-foreground flex min-h-11 items-center justify-between rounded-md px-2 font-mono text-sm transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Command className="h-4 w-4" aria-hidden="true" />
                  <span>Command Palette</span>
                </span>
                <kbd className="border-border bg-muted text-muted-foreground inline-flex h-5 items-center gap-0.5 rounded border px-1.5 text-[10px]">
                  <span>{isMac ? '⌘' : 'Ctrl'}</span>J
                </kbd>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
