import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { ContactPanel } from '@/components/ContactPanel';
import { HeroVisual } from '@/components/HeroVisual';
import { ProjectArtwork } from '@/components/ProjectArtwork';
import { Reveal } from '@/components/Reveal';
import { RibbonArt } from '@/components/RibbonArt';
import { ScrollWords } from '@/components/ScrollWords';
import { Terminal } from '@/components/Terminal';
import { CareerWidget } from '@/components/widgets/CareerWidget';
import { ClockWidget } from '@/components/widgets/ClockWidget';
import { DocumentsWidget } from '@/components/widgets/DocumentsWidget';
import { PipelineWidget } from '@/components/widgets/PipelineWidget';
import { StackWidget } from '@/components/widgets/StackWidget';
import { projects } from '@/lib/projects';
import { site } from '@/lib/site';

// The career chart runs up to today, so rebuild the page once a day.
export const revalidate = 86400;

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
              <Link className="btn btn-dark" href="/work">Explore my work</Link>
              <a className="btn btn-outline" href={site.resumePath} target="_blank" rel="noopener noreferrer">View résumé <Arrow diagonal /></a>
            </Reveal>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="container widgets" aria-labelledby="widgets-heading">
        <h2 id="widgets-heading">At a glance</h2>
        <div className="widget-grid">
          <PipelineWidget />
          <ClockWidget />
          <DocumentsWidget />
          <Terminal />
          <StackWidget />
          <CareerWidget />
          <a className="widget widget-resume" href={site.resumePath} target="_blank" rel="noopener noreferrer">
            <h3>Résumé</h3>
            <span className="resume-sheet" aria-hidden="true"><i /><i /><i /><i /><i /></span>
            <p>Open the PDF <Arrow diagonal /></p>
          </a>
        </div>
      </section>

      <section className="section" id="work" aria-labelledby="work-heading">
        <div className="container">
          <Reveal as="div" className="section-intro">
            <h2 id="work-heading">Work that ships. Systems that stay.</h2>
            <p>Three real engineering workstreams, explored through their challenges, architecture, and implementation choices. Client details are intentionally generalized.</p>
          </Reveal>
          <ul className="project-stack">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  className={`project-card accent-${project.accent}`}
                  aria-label={`Read case study: ${project.shortTitle}`}
                >
                  <div className="project-card-info">
                    <h3>{project.shortTitle}</h3>
                    <p>{project.teaser}</p>
                    <div className="tags">{project.stack.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
                    <span className="project-card-cta">Read case study <Arrow /></span>
                  </div>
                  <ProjectArtwork accent={project.accent} />
                </Link>
              </li>
            ))}
          </ul>
          <Link className="btn btn-outline see-all" href="/work">See all work <Arrow /></Link>
          <p className="fine-print">Selected work reflects contributions to enterprise client programmes, not independently published open-source products. Diagrams are illustrative.</p>
        </div>
      </section>

      <section className="statement" aria-labelledby="statement-heading">
        <div className="container">
          <ScrollWords id="statement-heading" text="The best AI systems don’t stop at the demo. They handle unpredictable inputs, failed requests, strict data contracts, and the people depending on them." />
          <p>That&apos;s the work I care about.</p>
        </div>
        <RibbonArt />
      </section>

      <ContactPanel />
    </main>
  );
}
