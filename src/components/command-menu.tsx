'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import {
  Home,
  FolderGit2,
  BookOpen,
  FileText,
  Printer,
  Tv,
  Sun,
  Moon,
  Copy,
  Check,
  Rss,
  ExternalLink,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon, XIcon, IGIcon } from '@/components/icons';
import { RESUME_DATA } from '@/data/resume-data';
import { toggleSiteStyle, useSiteStyle } from './SiteStyleToggle';

interface Props {
  links?: { url: string; title: string }[];
}

export function openCommandMenu() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-command-menu'));
  }
}

export const CommandMenu = ({ links = [] }: Props) => {
  const [open, setOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const [siteStyle] = useSiteStyle();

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
      <CommandInput placeholder="Type a command or search..." />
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
            value="projects portfolio work applications apps"
            onSelect={() => runCommand(() => router.push('/projects'))}
          >
            <FolderGit2 className="mr-2 h-4 w-4" />
            <span>Projects</span>
          </CommandItem>
          <CommandItem
            value="blog articles writing tech posts"
            onSelect={() => runCommand(() => router.push('/blog'))}
          >
            <BookOpen className="mr-2 h-4 w-4" />
            <span>Blog</span>
          </CommandItem>
          <CommandItem
            value="resume cv about experience skills education bio"
            onSelect={() => runCommand(() => router.push('/about'))}
          >
            <FileText className="mr-2 h-4 w-4" />
            <span>Resume / CV</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {/* Actions */}
        <CommandGroup heading="Actions">
          <CommandItem
            value="print export pdf resume document download"
            onSelect={() => runCommand(() => window.print())}
          >
            <Printer className="mr-2 h-4 w-4" />
            <span>Export / Print Resume</span>
            <CommandShortcut>Print</CommandShortcut>
          </CommandItem>
          <CommandItem
            value="aesthetic crt modern 80s terminal style retro switch toggle"
            onSelect={() => runCommand(() => toggleSiteStyle())}
          >
            <Tv className="mr-2 h-4 w-4" />
            <span>
              Switch Style ({siteStyle === 'eighties' ? 'Switch to Modern' : 'Switch to 80s CRT'})
            </span>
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
            <span>Toggle Theme ({resolvedTheme === 'dark' ? 'Light' : 'Dark'})</span>
          </CommandItem>
          <CommandItem
            value={`copy email hey@hellovg.win contact mail message`}
            onSelect={handleCopyEmail}
          >
            {copiedEmail ? (
              <Check className="mr-2 h-4 w-4 text-emerald-500" />
            ) : (
              <Copy className="mr-2 h-4 w-4" />
            )}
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
            onSelect={() => runCommand(() => router.push('/feed.xml'))}
          >
            <Rss className="mr-2 h-4 w-4" />
            <span>RSS Feed (/feed.xml)</span>
            <ExternalLink className="text-muted-foreground ml-auto h-3.5 w-3.5" />
          </CommandItem>
        </CommandGroup>

        {links.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Custom Links">
              {links.map(({ url, title }) => (
                <CommandItem
                  key={url}
                  value={`${title} link external`}
                  onSelect={() =>
                    runCommand(() => window.open(url, '_blank', 'noopener,noreferrer'))
                  }
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  <span>{title}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </CommandDialog>
  );
};
