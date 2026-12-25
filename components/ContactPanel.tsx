import { CopyEmail } from './CopyEmail';
import { GradientField } from './GradientField';
import { Reveal } from './Reveal';
import { RibbonArt } from './RibbonArt';
import { site } from '@/lib/site';

export function ContactPanel() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="contact-panel">
        <GradientField />
        <RibbonArt tone="light" />
        <Reveal as="div" className="contact-inner">
          <h2 id="contact-heading">Have a complex problem? Let&apos;s talk.</h2>
          <p>AI applications, document workflows, API architecture, or simply a good technical conversation — my inbox is open.</p>
          <div className="contact-links">
            <a href={`mailto:${site.email}`} className="contact-email">{site.email}</a>
            <CopyEmail />
          </div>
          <span className="contact-location">{site.location}</span>
        </Reveal>
      </div>
    </section>
  );
}
