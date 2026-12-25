import { projects } from './projects';
import { site } from './site';

export type Command = {
  id: string;
  label: string;
  group: 'Pages' | 'Case studies' | 'Actions';
  keywords: string;
  href?: string;
  action?: 'copy-email';
};

export const commands: Command[] = [
  { id: 'home', label: 'Home', group: 'Pages', keywords: 'start widgets', href: '/' },
  { id: 'work', label: 'Work', group: 'Pages', keywords: 'projects portfolio case studies', href: '/work' },
  { id: 'about', label: 'About', group: 'Pages', keywords: 'experience career education skills', href: '/about' },
  { id: 'contact', label: 'Contact', group: 'Pages', keywords: 'email talk hire message', href: '/contact' },
  ...projects.map((project) => ({
    id: project.slug,
    label: project.shortTitle,
    group: 'Case studies' as const,
    keywords: `${project.category} ${project.stack.join(' ')}`,
    href: `/work/${project.slug}`,
  })),
  { id: 'copy-email', label: 'Copy email address', group: 'Actions', keywords: `contact ${site.email}`, action: 'copy-email' },
  { id: 'resume', label: 'Open résumé', group: 'Actions', keywords: 'resume cv pdf download', href: site.resumePath },
];

/** Commands containing every typed word, in the label or its keywords. */
export function searchCommands(query: string): Command[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return commands.filter((command) => {
    const text = `${command.label} ${command.keywords}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
