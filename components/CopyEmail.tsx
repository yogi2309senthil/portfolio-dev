'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <button type="button" onClick={handleCopy} className="copy-button" aria-live="polite">
      {copied ? 'Copied' : 'Copy email'}
      <span aria-hidden="true">{copied ? '✓' : '↗'}</span>
    </button>
  );
}
