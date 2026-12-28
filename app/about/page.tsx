import type { Metadata } from 'next';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Arrow } from '@/components/Arrow';
import { ContactPanel } from '@/components/ContactPanel';
import { Reveal } from '@/components/Reveal';
import { TimelineRail } from '@/components/TimelineRail';
import { capabilities, experience, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'Yogeshwaran Senthilkumar, an AI application developer working across backend systems, document AI and client delivery.',
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="container page-hero">
        <Reveal as="h1">I&apos;m Yogeshwaran. I like messy problems.</Reveal>
        <Reveal as="p" index={1}>I&apos;m an AI application developer at Payoda Technologies. I work directly with client teams to turn loosely defined requirements into software they can rely on.</Reveal>
        <Reveal as="div" index={2}>
          <a className="text-link" href={site.resumePath} target="_blank" rel="noopener noreferrer">View résumé <Arrow diagonal /></a>
        </Reveal>
      </section>

      <section className="container about-story">
        <div>
          <p>I like finding the shape of an ambiguous problem, making its trade-offs understandable, and turning it into software that can be maintained long after the first release.</p>
          <p>That means I&apos;m there for the whole job: the first workshops, the build, the demos, the testing and the launch. You deal with the person doing the work.</p>
        </div>
        <dl className="facts">
          <div><dt>Based in</dt><dd>{site.location}</dd></div>
          <div><dt>Working at</dt><dd>Payoda Technologies</dd></div>
          <div><dt>Languages</dt><dd>English (professional), Tamil (native)</dd></div>
          <div><dt>Education</dt><dd>B.E. Electronics &amp; Communication, Kongu Engineering College</dd></div>
        </dl>
      </section>

      <section className="section" aria-label="Experience highlights">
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

      <section className="section" id="expertise" aria-labelledby="expertise-heading">
        <div className="container">
          <h2 id="expertise-heading" className="section-heading">What I work with</h2>
          <div className="capabilities">
            {capabilities.map((capability, index) => (
              <Reveal as="article" className="capability" key={capability.title} index={index} step={0.06}>
                <h3>{capability.title}</h3>
                <div>
                  <p>{capability.description}</p>
                  <p>{capability.skills.join(', ')}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="experience" aria-labelledby="career-heading">
        <div className="container career-grid">
          <h2 id="career-heading">Experience</h2>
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
