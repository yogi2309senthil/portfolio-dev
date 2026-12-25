import Link from 'next/link';
import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-identity">
          <Link href="/" className="logo-mark" aria-label="Back to homepage">y</Link>
          <span>Built with intent. Designed to last.</span>
        </div>
        <div className="footer-links">
          <Link href="/work">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.resumePath} target="_blank" rel="noopener noreferrer">Résumé</a>
        </div>
        <small>© {new Date().getFullYear()} {site.name}</small>
      </div>
    </footer>
  );
}
