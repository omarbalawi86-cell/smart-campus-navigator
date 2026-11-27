import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, IBM_Plex_Sans_Arabic, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CampusProvider } from '@/lib/i18n';
import { CampusAssistant } from '@/components/assistant/CampusAssistant';
import { PwaRegistrar } from '@/components/pwa/PwaRegistrar';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-arabic',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yarmouk Spatial OS | Smart Campus Navigator',
  description:
    'Interactive 3D Smart Campus Navigator, A* pedestrian routing, AR street-view wayfinding, and AI Copilot for Yarmouk University.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#05070B',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${jakarta.variable} ${ibmArabic.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-[#F8FAFC] font-sans text-slate-900 antialiased selection:bg-emerald-500/30 selection:text-emerald-200 dark:bg-[#05070B] dark:text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-slate-950"
        >
          Skip to main content
        </a>
        <PwaRegistrar />
        <CampusProvider>
          {children}
          <CampusAssistant />
        </CampusProvider>
      </body>
    </html>
  );
}
