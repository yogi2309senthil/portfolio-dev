import type { Metadata } from 'next';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Arrow } from '@/components/Arrow';
import { ContactPanel } from '@/components/ContactPanel';
import { Reveal } from '@/components/Reveal';
import { RibbonArt } from '@/components/RibbonArt';
import { ScrollWords } from '@/components/ScrollWords';
import { TimelineRail } from '@/components/TimelineRail';
import { projects } from '@/lib/projects';
import { capabilities, experience, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'Yogeshwaran Senthilkumar, an AI application developer working across backend systems, document AI and client delivery.',
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="container page-hero">
        <Reveal as="h1">I work across the whole problem.</Reveal>
        <Reveal as="p" index={1}>I&apos;m Yogeshwaran Senthilkumar, an AI application developer with a background in backend systems and client-facing delivery.</Reveal>
        <Reveal as="div" index={2}>
          <a className="btn btn-outline" href={site.resumePath} target="_blank" rel="noopener noreferrer">View résumé <Arrow diagonal /></a>
        </Reveal>
      </section>
      <div className="about-ribbon"><RibbonArt /></div>

      <section className="container about-story">
        <p>I like finding the shape of an ambiguous problem, making its trade-offs understandable, and turning it into software that can be maintained long after the first release.</p>
        <p>My work spans requirements workshops, building services and AI workflows, third-party integrations, infrastructure pipelines, stakeholder demos, and UAT support.</p>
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

      <section className="statement about-creed" aria-labelledby="creed-heading">
        <div className="container"><ScrollWords id="creed-heading" text="Understand deeply. Design simply. Ship responsibly." /></div>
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

      <section className="section" id="experience" aria-labelledby="career-heading">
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
      <ContactPanel />
    </main>
  );
}
