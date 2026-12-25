import Link from 'next/link';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Arrow } from '@/components/Arrow';
import { CopyEmail } from '@/components/CopyEmail';
import { GradientField } from '@/components/GradientField';
import { HeroVisual } from '@/components/HeroVisual';
import { ProjectArtwork } from '@/components/ProjectArtwork';
import { Reveal } from '@/components/Reveal';
import { RibbonArt } from '@/components/RibbonArt';
import { ScrollWords } from '@/components/ScrollWords';
import { Terminal } from '@/components/Terminal';
import { TimelineRail } from '@/components/TimelineRail';
import { projects } from '@/lib/projects';
import { capabilities, experience, site } from '@/lib/site';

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
              <Link className="btn btn-dark" href="#work">Explore selected work</Link>
              <a className="btn btn-outline" href={site.resumePath} target="_blank" rel="noopener noreferrer">View résumé <Arrow diagonal /></a>
            </Reveal>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="numbers" aria-label="Experience highlights">
        <Reveal as="div" className="container numbers-grid">
          <div>
            <strong><AnimatedCounter value={100} />K+</strong>
            <p>financial documents processed by an extraction pipeline I helped build</p>
          </div>
          <div>
            <strong><AnimatedCounter value={3} />+</strong>
            <p>years building software for enterprise client workflows</p>
          </div>
          <div>
            <strong>End to end</strong>
            <p>from discovery and implementation to deployment and iteration</p>
          </div>
        </Reveal>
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

      <section className="section" id="expertise" aria-labelledby="expertise-heading">
        <div className="container">
          <Reveal as="div" className="section-intro">
            <h2 id="expertise-heading">A focused stack, chosen for the problem.</h2>
            <p>Technology is a means to an outcome. My stack connects the intelligence layer with reliable services and repeatable delivery.</p>
          </Reveal>
          <div className="capabilities">
            {capabilities.map((capability, index) => (
              <Reveal as="article" className={`capability accent-${projects[index].accent}`} key={capability.title} index={index} step={0.06}>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <div className="tags">{capability.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section about" id="about" aria-labelledby="about-heading">
        <div className="container about-grid">
          <Reveal as="div">
            <Terminal />
          </Reveal>
          <Reveal as="div" index={1} className="about-content">
            <h2 id="about-heading">I work across the whole problem.</h2>
            <p>I&apos;m <strong>Yogeshwaran Senthilkumar</strong>, an AI application developer with a background in backend systems and client-facing delivery.</p>
            <p>I like finding the shape of an ambiguous problem, making its trade-offs understandable, and turning it into software that can be maintained long after the first release.</p>
            <p>My work spans requirements workshops, building services and AI workflows, third-party integrations, infrastructure pipelines, stakeholder demos, and UAT support.</p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="career-heading">
        <div className="container career-grid">
          <Reveal as="div" className="career-intro">
            <h2 id="career-heading">Experience, in practice.</h2>
            <p>Growing from hands-on software quality work to full-lifecycle AI and engineering delivery.</p>
          </Reveal>
          <div className="timeline">
            <TimelineRail />
            {experience.map((job, index) => (
              <Reveal as="article" className="timeline-entry" key={job.role} index={index} step={0.08}>
                <span className="timeline-date">{job.period}</span>
                <h3>{job.role}</h3>
                <p className="timeline-place">{job.company}</p>
                <p>{job.description}</p>
              </Reveal>
            ))}
            <Reveal as="article" className="timeline-entry">
              <span className="timeline-date">2019 — 2023</span>
              <h3>B.E. Electronics &amp; Communication Engineering</h3>
              <p className="timeline-place">Kongu Engineering College</p>
            </Reveal>
          </div>
        </div>
      </section>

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
    </main>
  );
}
