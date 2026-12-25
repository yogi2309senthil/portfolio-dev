import { describe, expect, it } from 'vitest';
import { projects } from './projects';
import { runCommand, suggestions } from './terminal';

describe('runCommand', () => {
  it('ignores case and surrounding spaces', () => {
    expect(runCommand('  WhoAmI ')).toEqual(runCommand('whoami'));
  });

  it('links every case study', () => {
    expect(runCommand('work').map((line) => line.href)).toEqual(projects.map((project) => `/work/${project.slug}`));
  });

  it('answers every suggested command', () => {
    for (const command of suggestions) expect(runCommand(command)[0].text).not.toMatch(/not found/i);
  });

  it('points to help for unknown commands and stays quiet for empty ones', () => {
    expect(runCommand('sudo')[0].text).toMatch(/type help/i);
    expect(runCommand('   ')).toEqual([]);
  });
});
