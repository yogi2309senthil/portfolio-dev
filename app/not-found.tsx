import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" className="not-found container">
      <h1>This page isn&apos;t here.</h1>
      <p>The link may be old or mistyped. The work is still where you left it.</p>
      <Link href="/" className="btn btn-dark">Back to home</Link>
    </main>
  );
}
