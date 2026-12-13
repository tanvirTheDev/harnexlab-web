import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SkipLink } from '@/components/SkipLink';
import { HeaderShell, SiteFooter } from '@/components/ds';
import { MotionBoot } from '@/components/motion/MotionBoot';
import '@/styles/globals.css';

const spaceGrotesk = localFont({
  src: [
    { path: './fonts/space-grotesk-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/space-grotesk-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-sg',
  display: 'swap',
  preload: true,
});

const inter = localFont({
  src: [
    { path: './fonts/inter-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/inter-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/inter-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: 'Harnexlab: Complex in. Simple out.',
  description:
    'Harnexlab turns complex business work into simple, controlled systems with AI and harness engineering.',
  // Staging: placeholders live here. Remove only after real content passes the pre-publish check.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${spaceGrotesk.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen, Grammarly) add attributes to <body> before React
          hydrates. This only ignores <body>'s own attributes; mismatches deeper in the tree are still reported. */}
      <body suppressHydrationWarning>
        <SkipLink />
        <HeaderShell />
        {children}
        <SiteFooter />
        <MotionBoot />
      </body>
    </html>
  );
}
