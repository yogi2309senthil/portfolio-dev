import type { Metadata } from 'next';
import { ContactComposer } from '@/components/ContactComposer';
import { CopyEmail } from '@/components/CopyEmail';
import { Reveal } from '@/components/Reveal';
import { ClockWidget } from '@/components/widgets/ClockWidget';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a conversation about AI applications, document workflows, APIs or Azure delivery.',
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <section className="container contact-page">
        <Reveal as="div" className="contact-page-intro">
          <h1>Tell me about your project.</h1>
          <p>Rough ideas are fine. Tell me what you&apos;re trying to solve and who it&apos;s for, and we can work out the rest together.</p>
          <ContactComposer />
        </Reveal>
        <Reveal as="div" index={1} className="contact-page-side">
          <div className="contact-direct">
            <h2>Or write directly</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <CopyEmail />
          </div>
          <ClockWidget />
        </Reveal>
      </section>
    </main>
  );
}
