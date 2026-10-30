'use client';

import { useEffect, useState } from 'react';
import { Tv } from 'lucide-react';

export type SiteStyle = 'eighties' | 'modern';

export const SITE_STYLE_STORAGE_KEY = 'cv-site-style';
export const SITE_STYLE_EVENT = 'cv-site-style-change';

export function getDefaultSiteStyle(): SiteStyle {
  return process.env.NEXT_PUBLIC_SITE_THEME === 'modern' ? 'modern' : 'eighties';
}

export function getSiteStyle(): SiteStyle {
  if (typeof window === 'undefined') {
    return getDefaultSiteStyle();
  }
  const saved = localStorage.getItem(SITE_STYLE_STORAGE_KEY);
  if (saved === 'eighties' || saved === 'modern') {
    return saved;
  }
  const currentAttr = document.documentElement.dataset.siteTheme;
  if (currentAttr === 'eighties' || currentAttr === 'modern') {
    return currentAttr;
  }
  return getDefaultSiteStyle();
}

export function setSiteStyle(style: SiteStyle): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SITE_STYLE_STORAGE_KEY, style);
  } catch {
    // ignore potential localStorage quota or security errors
  }
  document.documentElement.dataset.siteTheme = style;
  window.dispatchEvent(new CustomEvent(SITE_STYLE_EVENT, { detail: style }));
}

export function toggleSiteStyle(): SiteStyle {
  const current = getSiteStyle();
  const next: SiteStyle = current === 'eighties' ? 'modern' : 'eighties';
  setSiteStyle(next);
  return next;
}

export function useSiteStyle(): [SiteStyle, (newStyle?: SiteStyle) => void] {
  const [style, setStyle] = useState<SiteStyle>(getDefaultSiteStyle);

  useEffect(() => {
    const current = getSiteStyle();
    setStyle(current);
    if (document.documentElement.dataset.siteTheme !== current) {
      document.documentElement.dataset.siteTheme = current;
    }

    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<SiteStyle>;
      if (customEvent.detail === 'eighties' || customEvent.detail === 'modern') {
        setStyle(customEvent.detail);
      } else {
        setStyle(getSiteStyle());
      }
    };

    window.addEventListener(SITE_STYLE_EVENT, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(SITE_STYLE_EVENT, handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  const toggle = (newStyle?: SiteStyle) => {
    if (newStyle) {
      setSiteStyle(newStyle);
      setStyle(newStyle);
    } else {
      const next = toggleSiteStyle();
      setStyle(next);
    }
  };

  return [style, toggle];
}

export function SiteStyleToggle() {
  const [style, toggle] = useSiteStyle();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="border-border inline-flex h-11 w-11 items-center justify-center rounded-md border opacity-0"
        aria-hidden="true"
      />
    );
  }

  const isEighties = style === 'eighties';
  const label = isEighties
    ? 'Switch between 80s CRT and Modern terminal style (Current: 80s CRT)'
    : 'Switch between 80s CRT and Modern terminal style (Current: Modern)';

  return (
    <button
      type="button"
      onClick={() => toggle()}
      className="border-border text-muted-foreground hover:border-neon-green/60 hover:text-neon-green relative inline-flex h-11 items-center justify-center gap-1.5 rounded-md border px-2.5 font-mono text-xs font-semibold transition-all"
      aria-label="Switch between 80s CRT and Modern terminal style"
      title={label}
    >
      <Tv className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="font-mono text-[11px] font-bold tracking-wider">
        {isEighties ? 'CRT' : 'MOD'}
      </span>
    </button>
  );
}
