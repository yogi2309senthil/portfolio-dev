import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/Arrow';
import { ProjectArtwork } from '@/components/ProjectArtwork';
import { Reveal } from '@/components/Reveal';
import { getProject, projects } from '@/lib/projects';

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Project not found' };
  return { title: project.shortTitle, description: project.teaser };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((entry) => entry.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <main id="main-content" className="case-page">
      <section className="case-hero">
        <div className="container">
          <Link href="/#work" className="back-link"><span aria-hidden="true">←</span> ALL PROJECTS</Link>
          <Reveal as="div" className="case-heading">
            <p className="section-kicker"><span>{project.number}</span> / {project.category}</p>
            <h1>{project.title}</h1>
            <p className="case-intro">{project.overview}</p>
          </Reveal>
          <div className="case-hero-detail">
            <div><span>MY ROLE</span><p>{project.role}</p></div>
            <div><span>FOCUS</span><p>{project.category}</p></div>
            <div><span>SELECTED WORK</span><p>Enterprise client programme</p></div>
          </div>
        </div>
      </section>

      <section className="case-art-section" aria-label="Illustration for the engineering workstream">
        <Reveal as="div" className="container">
          <ProjectArtwork accent={project.accent} compact />
        </Reveal>
      </section>

      <section className="case-metrics-section">
        <div className="container case-metrics-grid">
          {project.highlights.map((item, i) => (
            <Reveal as="div" className="case-metric" key={item.label} index={i} step={0.1}>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section case-story">
        <div className="container case-story-grid">
          <div>
            <p className="section-kicker"><span>01</span> / CONTEXT</p>
            <h2>The problem,<br /><span className="text-muted">then the approach.</span></h2>
          </div>
          <div className="case-story-copy">
            <Reveal as="div">
              <span>THE CHALLENGE</span>
              <p>{project.challenge}</p>
            </Reveal>
            <Reveal as="div" index={1}>
              <span>WHAT I BUILT</span>
              <p>{project.approach}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section architecture-section">
        <div className="container">
          <div className="architecture-heading">
            <div>
              <p className="section-kicker"><span>02</span> / SYSTEM DESIGN</p>
              <h2>A clear path<br /><span className="text-muted">through the system.</span></h2>
            </div>
            <p>Simplified conceptual flow based on the responsibilities described in my résumé. Internal client implementation details are intentionally excluded.</p>
          </div>
          <ol className="architecture-grid">
            {project.architecture.map((step, i) => (
              <Reveal as="li" key={step.title} index={i} step={0.08}>
                <div className="architecture-top">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true">{i === project.architecture.length - 1 ? '✓' : '→'}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section decisions-section">
        <div className="container decisions-grid">
          <div>
            <p className="section-kicker"><span>03</span> / THE ENGINEERING</p>
            <h2>Details that<br /><span className="text-muted">make it dependable.</span></h2>
          </div>
          <div className="decisions-list">
            {project.decisions.map((item, i) => (
              <Reveal as="article" key={item.title} index={i} step={0.1}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.explanation}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section outcome-section">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="container outcome-grid">
          <Reveal as="div">
            <p className="section-kicker light-kicker"><span>04</span> / THE OUTCOME</p>
            <h2>Built to deliver.</h2>
            <p>{project.outcome}</p>
          </Reveal>
          <Reveal as="div" index={1}>
            <span>TECHNOLOGIES & PRACTICES</span>
            <div className="outcome-tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
            <div className="case-privacy-note">The project information here represents selected professional contributions. This site does not disclose client identities, confidential data, private source code, or unverified performance metrics.</div>
          </Reveal>
        </div>
      </section>

      <section className="next-case-section">
        <div className="container">
          <p>UP NEXT / {nextProject.number}</p>
          <Link href={`/work/${nextProject.slug}`}>
            <span>{nextProject.shortTitle}</span>
            <span className="next-arrow"><Arrow diagonal /></span>
          </Link>
          <Link className="back-all" href="/#work">← Return to all work</Link>
        </div>
      </section>
    </main>
  );
}
