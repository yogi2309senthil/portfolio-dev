'use client';

import Link from 'next/link';
import { useState } from 'react';
import { projects } from '@/lib/projects';
import { Arrow } from './Arrow';
import { ProjectArtwork } from './ProjectArtwork';

const technologies = [...new Set(projects.flatMap((project) => project.stack))];

/** Every project, with a technology picker that shows where each one was used. */
export function WorkIndex() {
  const [tech, setTech] = useState<string | null>(null);
  const matches = projects.filter((project) => !tech || project.stack.includes(tech));

  return (
    <>
      <div className="tech-picker">
        <p id="tech-picker-label">Pick a technology to see where I&apos;ve used it.</p>
        <div role="group" aria-labelledby="tech-picker-label">
          {technologies.map((name) => (
            <button key={name} type="button" aria-pressed={tech === name} onClick={() => setTech(tech === name ? null : name)}>{name}</button>
          ))}
        </div>
        <p role="status">{tech ? `${tech}: ${matches.length} of ${projects.length} projects` : `${projects.length} projects`}</p>
      </div>
      <ul className="work-list">
        {projects.map((project) => (
          <li key={project.slug} data-dimmed={!matches.includes(project)}>
            <Link href={`/work/${project.slug}`} className={`work-row accent-${project.accent}`}>
              <div className="work-art"><ProjectArtwork accent={project.accent} /></div>
              <div className="work-info">
                <h2>{project.shortTitle}</h2>
                <p>{project.teaser}</p>
                <dl>
                  {project.highlights.map((item) => <div key={item.label}><dt>{item.value}</dt><dd>{item.label}</dd></div>)}
                </dl>
                <span className="project-card-cta">Read case study <Arrow /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
