import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/Arrow';
import { GradientField } from '@/components/GradientField';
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
    <main id="main-content" className={`case-page accent-${project.accent}`}>
      <section className="case-hero">
        <div className="case-hero-panel">
          <GradientField />
          <div className="case-hero-inner">
            <Link href="/#work" className="back-link"><span aria-hidden="true">←</span> All projects</Link>
            <Reveal as="div" className="case-heading">
              <h1>{project.title}</h1>
              <p>{project.overview}</p>
            </Reveal>
            <ProjectArtwork accent={project.accent} compact />
          </div>
        </div>
      </section>

      <section className="container case-facts" aria-label="Project highlights">
        <p className="case-role"><span>My role</span> {project.role}</p>
        <div className="numbers-grid">
          {project.highlights.map((item, i) => (
            <Reveal as="div" key={item.label} index={i} step={0.08}>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container case-story">
          <Reveal as="div">
            <h2>The challenge</h2>
            <p>{project.challenge}</p>
          </Reveal>
          <Reveal as="div" index={1}>
            <h2>What I built</h2>
            <p>{project.approach}</p>
          </Reveal>
        </div>
      </section>

      <section className="section architecture">
        <div className="container">
          <div className="section-intro">
            <h2>A clear path through the system.</h2>
            <p>Simplified conceptual flow based on the responsibilities described in my résumé. Internal client implementation details are intentionally excluded.</p>
          </div>
          <ol className="flow">
            {project.architecture.map((step, i) => (
              <Reveal as="li" key={step.title} index={i} step={0.08}>
                <span className="flow-node" aria-hidden="true">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container decisions">
          <h2>Details that make it dependable.</h2>
          <div>
            {project.decisions.map((item) => (
              <Reveal as="article" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.explanation}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container outcome">
        <Reveal as="div">
          <h2>Built to deliver.</h2>
          <p className="outcome-text">{project.outcome}</p>
          <div className="tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
          <p className="fine-print">The project information here represents selected professional contributions. This site does not disclose client identities, confidential data, private source code, or unverified performance metrics.</p>
        </Reveal>
      </section>

      <section className="container next-case">
        <Link href={`/work/${nextProject.slug}`} className={`next-link accent-${nextProject.accent}`}>
          <span>Next project</span>
          <strong>{nextProject.shortTitle} <Arrow /></strong>
        </Link>
      </section>
    </main>
  );
}
