'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import {
  Home,
  FolderGit2,
  BookOpen,
  FileText,
  Printer,
  Sun,
  Moon,
  Copy,
  Check,
  Rss,
  ExternalLink,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon, XIcon, IGIcon } from '@/components/icons';
import { RESUME_DATA } from '@/data/resume-data';

export function openCommandMenu() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-command-menu'));
  }
}

export const CommandMenu = () => {
  const [open, setOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const printPending = useRef(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'j' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    const handleOpen = () => setOpen(true);

    document.addEventListener('keydown', down);
    window.addEventListener('open-command-menu', handleOpen);
    return () => {
      document.removeEventListener('keydown', down);
      window.removeEventListener('open-command-menu', handleOpen);
    };
  }, []);

  // "Print the CV" from another page: print once /about has rendered.
  useEffect(() => {
    const shouldPrint = printPending.current && pathname === '/about';
    printPending.current = false;
    if (!shouldPrint) return;

    const frame = requestAnimationFrame(() => window.print());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const printCv = () => {
    if (pathname === '/about') {
      window.print();
      return;
    }
    printPending.current = true;
    router.push('/about');
  };

  const runCommand = (action: () => void) => {
    setOpen(false);
    action();
  };

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(RESUME_DATA.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
    setOpen(false);
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url:
        RESUME_DATA.contact.social.find((s) => s.name.toLowerCase() === 'github')?.url ||
        'https://github.com/vimalgovind143',
      icon: GitHubIcon,
    },
    {
      name: 'LinkedIn',
      url:
        RESUME_DATA.contact.social.find((s) => s.name.toLowerCase() === 'linkedin')?.url ||
        'https://www.linkedin.com/in/vimalgovind/',
      icon: LinkedInIcon,
    },
    {
      name: 'X (Twitter)',
      url:
        RESUME_DATA.contact.social.find((s) => s.name.toLowerCase() === 'x')?.url ||
        'https://x.com/vimalgovind',
      icon: XIcon,
    },
    {
      name: 'Instagram',
      url:
        RESUME_DATA.contact.social.find((s) => s.name.toLowerCase() === 'instagram')?.url ||
        'https://instagram.com/vimalgovind',
      icon: IGIcon,
    },
  ];

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search pages and actions" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        {/* Navigation */}
        <CommandGroup heading="Navigation">
          <CommandItem
            value="home landing index"
            onSelect={() => runCommand(() => router.push('/'))}
          >
            <Home className="mr-2 h-4 w-4" />
            <span>Home</span>
          </CommandItem>
          <CommandItem
            value="work projects portfolio applications apps"
            onSelect={() => runCommand(() => router.push('/projects'))}
          >
            <FolderGit2 className="mr-2 h-4 w-4" />
            <span>Work</span>
          </CommandItem>
          <CommandItem
            value="writing blog articles tech posts"
            onSelect={() => runCommand(() => router.push('/blog'))}
          >
            <BookOpen className="mr-2 h-4 w-4" />
            <span>Writing</span>
          </CommandItem>
          <CommandItem
            value="cv resume about experience skills education bio"
            onSelect={() => runCommand(() => router.push('/about'))}
          >
            <FileText className="mr-2 h-4 w-4" />
            <span>CV</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {/* Actions */}
        <CommandGroup heading="Actions">
          <CommandItem
            value="print export pdf resume document download"
            onSelect={() => runCommand(printCv)}
          >
            <Printer className="mr-2 h-4 w-4" />
            <span>Print the CV</span>
          </CommandItem>
          <CommandItem
            value="theme dark light color mode toggle"
            onSelect={() => runCommand(() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'))}
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="mr-2 h-4 w-4" />
            ) : (
              <Moon className="mr-2 h-4 w-4" />
            )}
            <span>Switch to {resolvedTheme === 'dark' ? 'light' : 'dark'} mode</span>
          </CommandItem>
          <CommandItem
            value={`copy email hey@hellovg.win contact mail message`}
            onSelect={handleCopyEmail}
          >
            {copiedEmail ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            <span>Copy Email ({RESUME_DATA.contact.email})</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {/* Social & External Links */}
        <CommandGroup heading="Social & Links">
          {socialLinks.map(({ name, url, icon: IconComponent }) => (
            <CommandItem
              key={name}
              value={`${name} social profile link external`}
              onSelect={() => runCommand(() => window.open(url, '_blank', 'noopener,noreferrer'))}
            >
              <IconComponent className="mr-2 h-4 w-4" />
              <span>{name}</span>
              <ExternalLink className="text-muted-foreground ml-auto h-3.5 w-3.5" />
            </CommandItem>
          ))}
          <CommandItem
            value="rss feed xml subscribe blog updates syndication"
            // A static file, not a route, so the router cannot load it.
            // eslint-disable-next-line @next/next/no-location-assign-relative-destination
            onSelect={() => runCommand(() => window.location.assign('/feed.xml'))}
          >
            <Rss className="mr-2 h-4 w-4" />
            <span>RSS Feed (/feed.xml)</span>
            <ExternalLink className="text-muted-foreground ml-auto h-3.5 w-3.5" />
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};
