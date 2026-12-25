import Link from 'next/link';
import { Reveal } from './Reveal';

export function ContactPanel() {
  return (
    <section className="contact container" id="contact" aria-labelledby="contact-heading">
      <Reveal as="div">
        <h2 id="contact-heading">Have a complex problem?</h2>
        <p>AI applications, document workflows, APIs, or simply a good technical conversation. My inbox is open.</p>
        <Link href="/contact" className="btn">Let&apos;s talk</Link>
      </Reveal>
    </section>
  );
}
