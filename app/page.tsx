import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { ContactPanel } from '@/components/ContactPanel';
import { HeroVisual } from '@/components/HeroVisual';
import { ProjectArtwork } from '@/components/ProjectArtwork';
import { Reveal } from '@/components/Reveal';
import { RibbonArt } from '@/components/RibbonArt';
import { ScrollWords } from '@/components/ScrollWords';
import { ClockWidget } from '@/components/widgets/ClockWidget';
import { DocumentsWidget } from '@/components/widgets/DocumentsWidget';
import { PipelineWidget } from '@/components/widgets/PipelineWidget';
import { projects } from '@/lib/projects';
import { site } from '@/lib/site';

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="hero" data-accent="cobalt" aria-labelledby="hero-title">
        <div className="container hero-layout">
          <div className="hero-copy">
            <Reveal as="h1" index={0} id="hero-title">
              Complex systems. <span>Clear outcomes.</span>
            </Reveal>
            <Reveal as="p" index={1} className="hero-lead">
              I&apos;m Yogeshwaran, an AI application developer and forward deployed engineer. I turn document-heavy workflows, disconnected APIs and difficult delivery problems into practical, production-ready software.
            </Reveal>
            <Reveal as="div" index={2} className="hero-buttons">
              <Link className="btn" href="/work">Explore my work</Link>
              <a className="text-link" href={site.resumePath} target="_blank" rel="noopener noreferrer">View résumé <Arrow diagonal /></a>
            </Reveal>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="container section" aria-labelledby="work-heading">
        <h2 id="work-heading" className="section-heading">Selected work</h2>
        <ul className="featured">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`} aria-label={`Read case study: ${project.shortTitle}`}>
                <div className="project-panel"><ProjectArtwork accent={project.accent} /></div>
                <h3>{project.shortTitle}</h3>
                <p>{project.teaser}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="fine-print">Selected work reflects contributions to enterprise client programmes, not independently published open-source products. Diagrams are illustrative.</p>
      </section>

      <section className="container section" aria-labelledby="widgets-heading">
        <h2 id="widgets-heading" className="section-heading">At a glance</h2>
        <div className="widget-grid">
          <PipelineWidget />
          <ClockWidget />
          <DocumentsWidget />
        </div>
      </section>

      <section className="section statement" aria-labelledby="statement-heading">
        <div className="container">
          <ScrollWords id="statement-heading" text="The best AI systems don’t stop at the demo. They handle unpredictable inputs, failed requests, strict data contracts, and the people depending on them." />
        </div>
        <RibbonArt />
      </section>

      <ContactPanel />
    </main>
  );
}
