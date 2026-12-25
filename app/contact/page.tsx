import type { Metadata } from 'next';
import { ContactComposer } from '@/components/ContactComposer';
import { CopyEmail } from '@/components/CopyEmail';
import { GradientField } from '@/components/GradientField';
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
          <h1>Let&apos;s talk.</h1>
          <p>AI applications, document workflows, API architecture, or simply a good technical conversation — my inbox is open.</p>
          <ContactComposer />
        </Reveal>
        <Reveal as="div" index={1} className="contact-page-side">
          <div className="contact-card">
            <GradientField />
            <h2>Prefer to write directly?</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <CopyEmail />
          </div>
          <ClockWidget />
        </Reveal>
      </section>
    </main>
  );
}
