import Link from 'next/link';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Arrow } from '@/components/Arrow';
import { CopyEmail } from '@/components/CopyEmail';
import { HeroVisual } from '@/components/HeroVisual';
import { MotionLink } from '@/components/MotionLink';
import { ProjectArtwork } from '@/components/ProjectArtwork';
import { Reveal } from '@/components/Reveal';
import { projects } from '@/lib/projects';
import { capabilities, experience, site } from '@/lib/site';

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="container hero-layout">
          <div className="hero-copy">
            <Reveal as="div" index={0} className="eyebrow eyebrow-with-dot">
              <span className="eyebrow-dot" /> AI APPLICATION DEVELOPER <span className="eyebrow-divider">/</span> FORWARD DEPLOYED ENGINEER
            </Reveal>
            <Reveal as="h1" index={1} id="hero-title">
              Complex systems.<br /><span>Clear outcomes.</span>
            </Reveal>
            <Reveal as="p" index={2} className="hero-lead">
              I&apos;m Yogeshwaran. I turn document-heavy workflows, disconnected APIs and difficult delivery problems into practical, production-ready software.
            </Reveal>
            <Reveal as="div" index={3} className="hero-buttons">
              <Link className="btn btn-dark" href="#work">Explore selected work <Arrow diagonal /></Link>
              <a className="btn btn-outline" href={site.resumePath} target="_blank" rel="noopener noreferrer">View résumé <span aria-hidden="true">↓</span></a>
            </Reveal>
            <Reveal as="div" index={4} className="hero-caption">
              <span className="tiny-square" /> BUILT WITH INTENTION <span className="caption-divider" /> ERODE, INDIA · ENTERPRISE CLIENT DELIVERY
            </Reveal>
          </div>
          <Reveal as="div" index={2} base={0.1}>
            <HeroVisual />
          </Reveal>
        </div>
        <div className="container hero-bottom-bar">
          <span>SELECTED ENGINEERING WORK / 2026</span>
          <a href="#work">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="numbers-section" aria-label="Experience highlights">
        <Reveal as="div" className="container numbers-grid">
          <div className="number-block">
            <strong><AnimatedCounter value={100} />K<span>+</span></strong>
            <p>financial documents processed by an extraction pipeline I helped build</p>
          </div>
          <div className="number-block">
            <strong><AnimatedCounter value={3} /><span>+</span></strong>
            <p>years building software for enterprise client workflows</p>
          </div>
          <div className="number-block">
            <strong>01<span>→</span>03</strong>
            <p>from discovery and implementation to deployment and iteration</p>
          </div>
        </Reveal>
      </section>

      <section className="section work-section" id="work" aria-labelledby="work-heading">
        <div className="container">
          <Reveal as="div" className="section-intro">
            <div>
              <p className="section-kicker"><span>01</span> / SELECTED WORK</p>
              <h2 id="work-heading">Work that ships.<br /><span className="text-muted">Systems that stay.</span></h2>
            </div>
            <p>Three real engineering workstreams, explored through their challenges, architecture, and implementation choices. Client details are intentionally generalized.</p>
          </Reveal>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <MotionLink
                href={`/work/${project.slug}`}
                className={`project-card project-card--${project.accent} project-card--${index + 1}`}
                key={project.slug}
                aria-label={`Read case study: ${project.shortTitle}`}
                variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
              >
                <div className="project-card-meta">
                  <span>{project.number} / {project.category}</span>
                  <span className="round-arrow"><Arrow diagonal /></span>
                </div>
                <div className="project-card-illustration"><ProjectArtwork accent={project.accent} /></div>
                <div className="project-card-info">
                  <p className="project-card-emphasis">{project.emphasis} <span>— {project.category.split(' · ')[0]}</span></p>
                  <h3>{project.shortTitle}</h3>
                  <p>{project.teaser}</p>
                  <div className="tech-pills">{project.stack.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
                </div>
              </MotionLink>
            ))}
          </div>
          <p className="work-disclaimer">Selected work reflects contributions to enterprise client programmes, not independently published open-source products. Diagrams are illustrative.</p>
        </div>
      </section>

      <section className="manifesto-section" aria-labelledby="manifesto-heading">
        <div className="grain-overlay" aria-hidden="true" />
        <Reveal as="div" className="container manifesto-layout">
          <div className="manifesto-top">
            <p className="section-kicker light-kicker"><span>02</span> / THE APPROACH</p>
            <span>ENGINEERING PRINCIPLES / 001</span>
          </div>
          <div className="manifesto-body">
            <div className="manifesto-asterisk" aria-hidden="true">✳</div>
            <h2 id="manifesto-heading">The best AI systems<br />don&apos;t stop at <em>the demo.</em></h2>
            <p>They handle unpredictable inputs, failed requests, strict data contracts, and the people depending on them. That&apos;s the work I care about.</p>
          </div>
          <div className="manifesto-bottom">
            <span>BUILD FOR THE REAL WORLD</span>
            <span>CLARITY / RELIABILITY / DELIVERY</span>
          </div>
        </Reveal>
      </section>

      <section className="section expertise-section" id="expertise" aria-labelledby="expertise-heading">
        <div className="container">
          <Reveal as="div" className="section-intro expertise-intro">
            <div>
              <p className="section-kicker"><span>03</span> / HOW I BUILD</p>
              <h2 id="expertise-heading">A focused stack.<br /><span className="text-muted">Chosen for the problem.</span></h2>
            </div>
            <p>Technology is a means to an outcome. My stack connects the intelligence layer with reliable services and repeatable delivery.</p>
          </Reveal>
          <div className="capabilities-grid">
            {capabilities.map((capability, index) => (
              <Reveal as="article" className="capability" key={capability.title} index={index} step={0.1}>
                <div className="capability-top">
                  <span>0{index + 1} / DISCIPLINE</span>
                  <span className="capability-symbol" aria-hidden="true">{['✳', '⟷', '⌘'][index]}</span>
                </div>
                <div>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </div>
                <div className="skill-tags">{capability.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section" id="about" aria-labelledby="about-heading">
        <div className="container about-grid">
          <Reveal as="div" className="about-title">
            <p className="section-kicker"><span>04</span> / BEYOND THE CODE</p>
            <h2 id="about-heading">I work across the<br /><span className="text-muted">whole problem.</span></h2>
            <div className="about-photo-abstract" aria-hidden="true">
              <span>Y / S</span>
              <span className="about-abstract-lines" />
            </div>
          </Reveal>
          <Reveal as="div" index={1} className="about-content">
            <p className="about-lead">I&apos;m <strong>Yogeshwaran Senthilkumar</strong>, an AI application developer with a background in backend systems and client-facing delivery.</p>
            <p>I like finding the shape of an ambiguous problem, making its trade-offs understandable, and turning it into software that can be maintained long after the first release.</p>
            <p>My work spans requirements workshops, building services and AI workflows, third-party integrations, infrastructure pipelines, stakeholder demos, and UAT support.</p>
            <div className="about-note">
              <span>HOW I THINK</span>
              <strong>Understand deeply. Design simply. Ship responsibly.</strong>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section career-section" aria-labelledby="career-heading">
        <div className="container career-grid">
          <Reveal as="div">
            <p className="section-kicker"><span>05</span> / THE JOURNEY</p>
            <h2 id="career-heading">Experience,<br /><span className="text-muted">in practice.</span></h2>
            <p className="career-description">Growing from hands-on software quality work to full-lifecycle AI and engineering delivery.</p>
          </Reveal>
          <div className="career-timeline">
            {experience.map((job, index) => (
              <Reveal as="article" className="career-entry" key={job.role} index={index} step={0.12}>
                <div className="career-date">
                  <span>0{index + 1}</span>
                  <span>{job.period}</span>
                </div>
                <h3>{job.role}</h3>
                <p className="career-company">{job.company}</p>
                <p>{job.description}</p>
              </Reveal>
            ))}
            <Reveal as="div" className="education-block" index={experience.length} step={0.12}>
              <span>EDUCATION</span>
              <strong>B.E. Electronics & Communication Engineering</strong>
              <p>Kongu Engineering College · 2019–2023</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-heading">
        <div className="grain-overlay" aria-hidden="true" />
        <Reveal as="div" className="container contact-layout">
          <div className="contact-head">
            <p className="section-kicker light-kicker"><span>06</span> / START A CONVERSATION</p>
            <span className="contact-location"><i /> OPEN TO INTERESTING ENGINEERING CONVERSATIONS</span>
          </div>
          <h2 id="contact-heading">Have a complex<br />problem? <em>Let&apos;s talk.</em></h2>
          <p className="contact-lead">AI applications, document workflows, API architecture, or simply a good technical conversation — my inbox is open.</p>
          <div className="contact-links">
            <a href={`mailto:${site.email}`} className="contact-email">{site.email} <Arrow diagonal /></a>
            <CopyEmail />
          </div>
          <div className="contact-foot">
            <span>{site.location}</span>
            <span>INTENTIONAL ENGINEERING, END TO END.</span>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
