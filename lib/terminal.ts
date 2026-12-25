import { projects } from './projects';
import { capabilities, experience, site } from './site';

export type TerminalLine = { text: string; href?: string };

export const suggestions = ['help', 'work', 'stack', 'experience', 'contact'] as const;

const help: [string, string][] = [
  ['whoami', 'who you are talking to'],
  ['work', 'case studies'],
  ['stack', 'tools I use'],
  ['experience', 'where I have worked'],
  ['contact', 'email and résumé'],
  ['clear', 'empty the screen'],
];

/** Output for a command. `clear` is handled by the component. */
export function runCommand(input: string): TerminalLine[] {
  const command = input.trim().toLowerCase();
  switch (command) {
    case '':
      return [];
    case 'help':
      return help.map(([name, about]) => ({ text: `${name.padEnd(12)}${about}` }));
    case 'whoami':
      return [
        { text: site.name },
        { text: site.title },
        { text: 'Understand deeply. Design simply. Ship responsibly.' },
      ];
    case 'work':
      return projects.map((project) => ({ text: project.shortTitle, href: `/work/${project.slug}` }));
    case 'stack':
      return capabilities.map((capability) => ({ text: capability.skills.join(', ') }));
    case 'experience':
      return experience.map((job) => ({ text: `${job.period}  ${job.role}, ${job.company}` }));
    case 'contact':
      return [
        { text: site.email, href: `mailto:${site.email}` },
        { text: 'Résumé (PDF)', href: site.resumePath },
      ];
    default:
      return [{ text: `Command not found: ${command}. Type help to see what works.` }];
  }
}
