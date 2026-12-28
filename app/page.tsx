import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { ContactPanel } from '@/components/ContactPanel';
import { HeroVisual } from '@/components/HeroVisual';
import { ProjectArtwork } from '@/components/ProjectArtwork';
import { Reveal } from '@/components/Reveal';
import { RibbonArt } from '@/components/RibbonArt';
import { ScrollWords } from '@/components/ScrollWords';
import { projects } from '@/lib/projects';
import { services, workSteps } from '@/lib/site';

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-layout">
          <div>
            <Reveal as="h1" id="hero-title">
              Hi, I&apos;m Yogeshwaran. <span>I build AI that handles the paperwork.</span>
            </Reveal>
            <Reveal as="p" index={1} className="hero-lead">
              I&apos;m an AI application developer with 3+ years of building document automation, APIs and cloud delivery for enterprise clients. I work directly with your team, from the first conversation to launch.
            </Reveal>
            <Reveal as="div" index={2} className="hero-buttons">
              <Link className="btn" href="/contact">Start a conversation</Link>
              <Link className="text-link" href="/work">See my work <Arrow /></Link>
            </Reveal>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="container section" aria-labelledby="work-heading">
        <h2 id="work-heading" className="section-heading">Recent client work</h2>
        <ul className="featured">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`}>
                <div className="project-panel"><ProjectArtwork accent={project.accent} /></div>
                <h3>{project.shortTitle}</h3>
                <p>{project.result}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="fine-print">My contributions to enterprise client programmes at Payoda Technologies. Client details are kept general, and the pictures are illustrations.</p>
      </section>

      <section className="container section" id="services" aria-labelledby="services-heading">
        <h2 id="services-heading" className="section-heading">What I can do for you</h2>
        <div>
          {services.map((service, index) => (
            <Reveal as="article" className="capability" key={service.title} index={index} step={0.06}>
              <h3>{service.title}</h3>
              <div>
                <p>{service.description}</p>
                <p>{service.tools}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container section" aria-labelledby="process-heading">
        <h2 id="process-heading" className="section-heading">How we&apos;d work together</h2>
        <ol className="flow flow--process">
          {workSteps.map((step, index) => (
            <Reveal as="li" key={step.title} index={index}>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section statement" aria-labelledby="statement-heading">
        <div className="container">
          <ScrollWords id="statement-heading" text="You deal with the person doing the work. I listen, build, show you progress often, and stay until it’s live." />
          <Link className="text-link" href="/about">More about me <Arrow /></Link>
        </div>
        <RibbonArt />
      </section>

      <ContactPanel />
    </main>
  );
}
