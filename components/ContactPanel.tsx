import Link from 'next/link';
import { Reveal } from './Reveal';

export function ContactPanel() {
  return (
    <section className="contact container" id="contact" aria-labelledby="contact-heading">
      <Reveal as="div">
        <h2 id="contact-heading">Have a project in mind?</h2>
        <p>Tell me what you&apos;re trying to solve, even if the requirements are still rough.</p>
        <Link href="/contact" className="btn">Start a conversation</Link>
      </Reveal>
    </section>
  );
}
