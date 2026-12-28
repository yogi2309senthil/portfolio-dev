import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/Arrow';
import { ContactPanel } from '@/components/ContactPanel';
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
      <section className="container case-hero">
        <div className="case-hero-inner">
          <Link href="/work" className="back-link"><span aria-hidden="true">←</span> All work</Link>
          <Reveal as="div" className="case-heading">
            <h1>{project.title}</h1>
            <p>{project.overview}</p>
            <p className="case-role">My role: {project.role}</p>
          </Reveal>
          <div className="project-panel"><ProjectArtwork accent={project.accent} compact /></div>
        </div>
      </section>

      <section className="container case-facts" aria-label="Project highlights">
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
            <h2>What I did</h2>
            <p>{project.approach}</p>
          </Reveal>
          <Reveal as="div" index={2}>
            <h2>The result</h2>
            <p>{project.outcome}</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>How it works</h2>
            <p>A simplified view. Client-specific details are left out.</p>
          </div>
          <ol className="flow">
            {project.architecture.map((step, i) => (
              <Reveal as="li" key={step.title} index={i} step={0.08}>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container decisions">
          <h2>Choices that mattered</h2>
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

      <section className="container section">
        <h2>Tools used</h2>
        <p className="outcome-text">{project.stack.join(', ')}</p>
        <p className="fine-print">This page describes my own contribution to a client programme. Client names, private data and source code are not shown.</p>
      </section>

      <section className="container next-case">
        <Link href={`/work/${nextProject.slug}`} className="next-link">
          <span>Next project</span>
          <strong>{nextProject.shortTitle} <Arrow /></strong>
        </Link>
      </section>
      <ContactPanel />
    </main>
  );
}
