import { Analytics } from '@vercel/analytics/react';
import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navigation } from '@/components/Navigation';
import BackgroundAnimation from '@/components/BackgroundAnimation';
import PointerTechTrail from '@/components/PointerTechTrail';
import CvChatAssistant from '@/components/CvChatAssistant';
import { Footer } from '@/components/Footer';
import { CommandMenu } from '@/components/command-menu';

import './globals.css';
import type React from 'react';
import { RESUME_DATA } from '@/data/resume-data';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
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
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const siteTheme = process.env.NEXT_PUBLIC_SITE_THEME === 'modern' ? 'modern' : 'eighties';

  return (
    <html lang="en" data-site-theme={siteTheme} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('cv-site-style');if(s==='modern'||s==='eighties'){document.documentElement.dataset.siteTheme=s;}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-body bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          storageKey="cv-theme-mode"
        >
          <div className="site-shell bg-background text-foreground flex min-h-screen flex-col">
            <BackgroundAnimation />
            <PointerTechTrail />
            <Navigation />
            <div className="eighties-statusline print:hidden" aria-hidden="true">
              <span>HELLOVG SYSTEMS // CV TERMINAL</span>
              <span>BUILD 86.09 // ONLINE</span>
            </div>
            <main className="site-main relative z-10 flex-1 pb-8 sm:pb-0">{children}</main>
            <Footer />
            <CvChatAssistant />
            <CommandMenu />
            <Analytics />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
