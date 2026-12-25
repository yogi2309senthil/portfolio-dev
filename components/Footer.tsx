import Link from 'next/link';
import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <small>© {new Date().getFullYear()} {site.name}</small>
        <div className="footer-links">
          <Link href="/work">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.resumePath} target="_blank" rel="noopener noreferrer">Résumé</a>
        </div>
      </div>
    </footer>
  );
}
