'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Arrow } from './Arrow';
import { OPEN_PALETTE } from './CommandPalette';

const navigation = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shortcut, setShortcut] = useState('⌘K');
  const { scrollY } = useScroll();
  const pathname = usePathname() ?? '';
  const currentFor = (href: string) => (pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'true' : undefined);

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.userAgent)) setShortcut('Ctrl K');
  }, []);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 12);
  });

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="header-inner container">
        <Link href="/" className="logo" aria-label="Yogeshwaran Senthilkumar, home" onClick={() => setMenuOpen(false)}>
          <span className="logo-mark" aria-hidden="true">y</span>
          <span className="logo-wordmark">Yogeshwaran<i className="caret" aria-hidden="true" /></span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={currentFor(item.href)}>{item.label}</Link>)}
        </nav>
        <div className="header-actions">
          <button type="button" className="header-search" aria-label="Quick search" aria-keyshortcuts="Meta+K Control+K" onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE))}>
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="9" cy="9" r="5.5" /><path d="m13.2 13.2 3.8 3.8" /></svg>
            <kbd>{shortcut}</kbd>
          </button>
          <Link href="/contact" className="header-contact">Let&apos;s talk</Link>
          <button
            type="button"
            className="menu-button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className={menuOpen ? 'menu-lines is-open' : 'menu-lines'}><i /><i /></span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {navigation.map((item) => (
              <Link href={item.href} key={item.href} aria-current={currentFor(item.href)} onClick={() => setMenuOpen(false)}>{item.label} <Arrow diagonal /></Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
