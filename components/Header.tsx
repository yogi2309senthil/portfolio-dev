'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useState } from 'react';

const navigation = [
  { href: '/work', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname() ?? '';
  const currentFor = (href: string) => (pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'true' : undefined);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 12);
  });

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="header-inner container">
        <Link href="/" className="logo" aria-label="Yogeshwaran Senthilkumar, home" onClick={() => setMenuOpen(false)}>
          Yogeshwaran
        </Link>
        <div className="header-actions">
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={currentFor(item.href)}>{item.label}</Link>)}
          </nav>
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
              <Link href={item.href} key={item.href} aria-current={currentFor(item.href)} onClick={() => setMenuOpen(false)}>{item.label}</Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
