import type { Metadata, Viewport } from 'next';
import { Doto, JetBrains_Mono, Poppins } from 'next/font/google';
import { MotionConfig } from 'framer-motion';
import { CommandPalette } from '@/components/CommandPalette';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';
import { site } from '@/lib/site';
import { easeOut } from '@/lib/motion';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

// Dot-matrix face that echoes the hero tiles. Large sizes only.
const dots = Doto({
  subsets: ['latin'],
  weight: ['900'],
  variable: '--font-dots',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title: {
    default: `${site.name} — AI Engineer & Developer`,
    template: `%s | ${site.name}`,
  },
  description:
    'Portfolio of Yogeshwaran Senthilkumar, AI Application Developer and Forward Deployed Engineer building document intelligence, reliable APIs and Azure delivery pipelines.',
  applicationName: `${site.name} Portfolio`,
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: {
    title: `${site.name} — AI Engineer & Developer`,
    description: 'Selected engineering work across Document AI, backend services, and cloud delivery.',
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
    <html lang="en" className={`${poppins.variable} ${mono.variable} ${dots.variable}`}>
      <body>
        <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease: easeOut }}>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <ScrollProgress />
          <Header />
          {children}
          <Footer />
          <CommandPalette />
        </MotionConfig>
      </body>
    </html>
  );
}
