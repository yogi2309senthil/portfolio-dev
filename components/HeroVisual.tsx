'use client';

import type { PointerEvent } from 'react';
import { useRef } from 'react';

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      className="hero-visual"
      aria-label="Illustration of a document AI workflow from incoming document to structured output"
      role="img"
      onPointerMove={handlePointerMove}
    >
      <div className="hero-visual-noise" />
      <div className="hero-visual-glow" />
      <div className="visual-orbit visual-orbit-one" />
      <div className="visual-orbit visual-orbit-two" />
      <div className="floating-chip chip-left">DOCUMENT INTELLIGENCE <span>✳</span></div>
      <div className="visual-dashboard">
        <div className="dashboard-top"><div className="dashboard-dots"><i /><i /><i /></div><span>intelligence / workflow</span><span className="dashboard-top-right">SYSTEM DESIGN</span></div>
        <div className="dashboard-content">
          <div className="dashboard-eyebrow"><span className="pulse-dot" /> EXTRACTION PIPELINE <span>ACTIVE FLOW</span></div>
          <div className="dashboard-document">
            <div className="dashboard-file"><span className="dashboard-file-icon">▤</span><div><strong>Financial document</strong><span>Unstructured input</span></div></div>
            <div className="dashboard-connection"><i /><span>CLASSIFY & READ</span><i /></div>
            <div className="dashboard-transform"><span className="dashboard-transform-icon">✳</span><div><strong>AI extraction</strong><span>LLM + schema validation</span></div><span className="transform-signal">↗</span></div>
          </div>
          <div className="dashboard-result"><div className="dashboard-result-head"><span>STRUCTURED OUTPUT</span><span>✓ VALIDATED</span></div><div><span>document_type</span><strong>financial_statement</strong></div><div><span>extraction</span><strong>completed</strong></div><div><span>status</span><strong>ready_for_use</strong></div></div>
        </div>
        <div className="dashboard-footer"><span>INPUT → INTELLIGENCE → OUTPUT</span><span>SYS / 001</span></div>
      </div>
      <div className="floating-chip chip-right"><span className="chip-sparkle">✦</span> MADE FOR PRODUCTION</div>
      <div className="visual-note">CONCEPTUAL SYSTEM VIEW — NOT A LIVE CLIENT DASHBOARD</div>
    </div>
  );
}
