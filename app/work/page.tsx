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
        <Reveal as="h1">Work that ships. Systems that stay.</Reveal>
        <Reveal as="p" index={1}>Three real engineering workstreams, explored through their challenges, architecture, and implementation choices. Client details are intentionally generalized.</Reveal>
      </section>
      <section className="container work-index" aria-label="Projects">
        <WorkIndex />
        <p className="fine-print">Selected work reflects contributions to enterprise client programmes, not independently published open-source products. Diagrams are illustrative.</p>
      </section>
      <ContactPanel />
    </main>
  );
}
