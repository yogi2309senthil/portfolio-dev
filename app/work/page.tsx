import type { Metadata } from 'next';
import { ContactPanel } from '@/components/ContactPanel';
import { Reveal } from '@/components/Reveal';
import { WorkIndex } from '@/components/WorkIndex';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Case studies in document intelligence, API integration and Azure delivery.',
};

export default function WorkPage() {
  return (
    <main id="main-content">
      <section className="container page-hero">
        <Reveal as="h1">Work I&apos;ve done for clients.</Reveal>
        <Reveal as="p" index={1}>Three projects from enterprise client programmes at Payoda Technologies. Names and details are kept general to protect the clients.</Reveal>
      </section>
      <section className="container work-index" aria-label="Projects">
        <WorkIndex />
        <p className="fine-print">These are my contributions as part of client programmes. The pictures are illustrations, not client screens.</p>
      </section>
      <ContactPanel />
    </main>
  );
}
