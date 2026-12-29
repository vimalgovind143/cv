import { Analytics } from '@vercel/analytics/react';
import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navigation } from '@/components/Navigation';
import CvChatAssistant from '@/components/CvChatAssistant';
import { Footer } from '@/components/Footer';
import { CommandMenu } from '@/components/command-menu';

import './globals.css';
import type React from 'react';
import { RESUME_DATA } from '@/data/resume-data';

const archivo = Archivo({
  subsets: ['latin'],
  display: 'swap',
  axes: ['wdth'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://cv.hellovg.win'),
  title: {
    default: `${RESUME_DATA.name} | Enterprise .NET & ERP Engineer`,
    template: `%s | ${RESUME_DATA.name}`,
  },
  description: RESUME_DATA.about,
  keywords: [
    'resume',
    'cv',
    'portfolio',
    RESUME_DATA.name,
    'software engineer',
    'full stack developer',
    'react',
    'next.js',
    'typescript',
  ],
  authors: [{ name: RESUME_DATA.name }],
  creator: RESUME_DATA.name,
  publisher: RESUME_DATA.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: RESUME_DATA.personalWebsiteUrl,
    siteName: `${RESUME_DATA.name} - CV`,
    title: `${RESUME_DATA.name} | Enterprise .NET & ERP Engineer`,
    description: RESUME_DATA.about,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: `${RESUME_DATA.name} | Enterprise .NET & ERP Engineer`,
    description: RESUME_DATA.about,
    creator: '@vimalgovind',
  },
  icons: {
    icon: [
      {
        url: '/favicon-vg.png?v=vg-4',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        url: '/favicon.ico?v=vg-4',
        sizes: '16x16 32x32 48x48',
        type: 'image/x-icon',
      },
    ],
    shortcut: ['/favicon-vg.png?v=vg-4'],
    apple: [
      {
        url: '/apple-icon.png?v=vg-4',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  alternates: {
    canonical: RESUME_DATA.personalWebsiteUrl,
    types: {
      'application/rss+xml': `${RESUME_DATA.personalWebsiteUrl}/feed.xml`,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eaf1eb' },
    { media: '(prefers-color-scheme: dark)', color: '#161b2e' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={archivo.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          storageKey="cv-theme-mode"
        >
          <div className="sheet">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CvChatAssistant />
          <CommandMenu />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
