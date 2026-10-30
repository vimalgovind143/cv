'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, Terminal } from 'lucide-react';
import { RESUME_DATA } from '@/data/resume-data';
import { openCommandMenu } from './command-menu';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'Resume' },
  { href: '/feed.xml', label: 'RSS Feed' },
];

export function Footer() {
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(
      typeof navigator !== 'undefined' &&
        /Mac|iPod|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
    );
  }, []);

  return (
    <footer className="site-footer border-border/50 bg-background/95 relative z-10 border-t print:hidden">
      <div className="mx-auto max-w-6xl px-6 py-10 pb-24 sm:py-12 sm:pb-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Col 1: Terminal Branding & Status */}
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-2 font-mono text-sm font-semibold">
              <span className="border-neon-green/40 bg-neon-green/10 text-neon-green flex h-7 w-7 items-center justify-center rounded-md border text-xs">
                &gt;_
              </span>
              <span className="text-foreground">hellovg.sys</span>
              <span className="text-muted-foreground/60">/</span>
              <span className="text-muted-foreground text-xs font-normal">{RESUME_DATA.name}</span>
            </div>
            <p className="text-muted-foreground max-w-sm text-xs leading-relaxed">
              {RESUME_DATA.about}
            </p>
            <div className="text-muted-foreground flex items-center gap-2 pt-1 font-mono text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>All systems operational · {RESUME_DATA.location}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase">
              Navigation
            </h3>
            <ul className="space-y-2 font-mono text-xs">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-neon-green flex items-center gap-1.5 transition-colors"
                  >
                    <span className="text-muted-foreground/40">&gt;</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Connect & Shortcut */}
          <div className="space-y-3 pr-0 sm:pr-24 md:col-span-4 lg:pr-0">
            <h3 className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase">
              Connect
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {RESUME_DATA.contact.social.map((item) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="border-border text-muted-foreground hover:border-neon-green/60 hover:text-neon-green inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors"
                  >
                    <IconComponent className="h-4 w-4" />
                  </a>
                );
              })}
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                aria-label="Send email"
                className="border-border text-muted-foreground hover:border-neon-green/60 hover:text-neon-green inline-flex h-9 items-center gap-1.5 rounded-md border px-2.5 font-mono text-xs transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{RESUME_DATA.contact.email}</span>
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={openCommandMenu}
                className="border-border text-muted-foreground hover:border-neon-green/60 hover:text-foreground group bg-muted/30 inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors"
                aria-label="Open command menu"
              >
                <Terminal className="text-muted-foreground group-hover:text-neon-green h-3.5 w-3.5" />
                <span>Command menu</span>
                <kbd className="border-border bg-muted text-muted-foreground group-hover:text-foreground inline-flex h-4 items-center gap-0.5 rounded border px-1 text-[10px]">
                  <span>{isMac ? '⌘' : 'Ctrl'}</span>J
                </kbd>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar with safe spacing from floating chat button */}
        <div className="border-border/40 text-muted-foreground mt-8 flex flex-col gap-2 border-t pt-6 pr-0 font-mono text-xs sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:pr-28 lg:pr-0">
          <p>
            © {new Date().getFullYear()} {RESUME_DATA.name}. Built with Next.js &amp; Cloudflare
            Pages.
          </p>
          <p className="text-muted-foreground/80 text-[11px]">
            Press{' '}
            <kbd className="border-border bg-muted text-muted-foreground rounded border px-1 py-0.5 text-[10px]">
              {isMac ? '⌘' : 'Ctrl'}J
            </kbd>{' '}
            anytime for quick commands
          </p>
        </div>
      </div>
    </footer>
  );
}
