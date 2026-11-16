import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" className="not-found container">
      <span className="section-kicker">404 / PAGE NOT FOUND</span>
      <h1>This page isn&apos;t here.</h1>
      <p>Let&apos;s get you back to the work.</p>
      <Link href="/" className="btn btn-dark">Back to home ↗</Link>
    </main>
  );
}
