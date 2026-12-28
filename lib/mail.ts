import { site } from './site';

export const topics = ['AI application', 'Document workflow', 'API or integration', 'Azure delivery', 'Something else'] as const;

export function composeMail(topic: string, message: string): string {
  const subject = topic === 'Something else' ? 'Hello from your portfolio' : `${topic}: let's talk`;
  const body = message.trim();
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
}
