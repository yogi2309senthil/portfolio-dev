import { describe, expect, it } from 'vitest';
import { getProject, projects } from './projects';

describe('projects', () => {
  it('has at least one project', () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it('has a unique slug for every project', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('gives every project a non-empty architecture, decisions and highlights list', () => {
    for (const project of projects) {
      expect(project.architecture.length).toBeGreaterThan(0);
      expect(project.decisions.length).toBeGreaterThan(0);
      expect(project.highlights.length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
    }
  });
});

describe('getProject', () => {
  it('returns the matching project for a known slug', () => {
    const [first] = projects;
    expect(getProject(first.slug)).toEqual(first);
  });

  it('returns undefined for an unknown slug', () => {
    expect(getProject('not-a-real-project')).toBeUndefined();
  });
});
