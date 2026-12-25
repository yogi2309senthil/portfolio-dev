'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useState } from 'react';
import { Arrow } from './Arrow';

const navigation = [
  { href: '/#work', label: 'Projects' },
  { href: '/#expertise', label: 'Expertise' },
  { href: '/#about', label: 'About' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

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
          {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link href="/#contact" className="header-contact">Let&apos;s talk <Arrow diagonal /></Link>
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
            {[...navigation, { href: '/#contact', label: 'Contact' }].map((item) => (
              <Link href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label} <Arrow diagonal /></Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
