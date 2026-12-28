import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Poppins } from 'next/font/google';
import { MotionConfig } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site } from '@/lib/site';
import { easeOut } from '@/lib/motion';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-poppins',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title: {
    default: `${site.name} — AI Engineer & Developer`,
    template: `%s | ${site.name}`,
  },
  description: 'I build document automation, APIs and cloud delivery for enterprise clients, working directly with your team from the first conversation to launch.',
  applicationName: `${site.name} Portfolio`,
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: {
    title: `${site.name} — AI Engineer & Developer`,
    description: 'I build document automation, APIs and cloud delivery for enterprise clients, working directly with your team from the first conversation to launch.',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${mono.variable}`}>
      <body>
        <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease: easeOut }}>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Header />
          {children}
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
