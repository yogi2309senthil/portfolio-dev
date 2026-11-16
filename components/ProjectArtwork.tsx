import type { Project } from '@/lib/projects';

type Props = { accent: Project['accent']; compact?: boolean };

export function ProjectArtwork({ accent, compact = false }: Props) {
  return (
    <div className={`project-art project-art--${accent} ${compact ? 'project-art--compact' : ''}`} aria-hidden="true">
      {accent === 'blue' && (
        <div className="art-paper">
          <div className="art-paper-top"><span className="art-file-icon">▤</span><span>financial_report.pdf</span><span>•••</span></div>
          <div className="art-paper-lines"><i /><i /><i /><i /></div>
          <div className="art-extract-card">
            <div className="art-extract-head"><span className="art-status" /> STRUCTURED OUTPUT <span>✓</span></div>
            <div className="art-code-row"><span>document_type</span><b>&quot;financial_statement&quot;</b></div>
            <div className="art-code-row"><span>fields</span><b>validated</b></div>
            <div className="art-code-row"><span>pipeline</span><b>complete</b></div>
          </div>
          <span className="art-corner-label">DOCUMENT / AI</span>
        </div>
      )}
      {accent === 'violet' && (
        <div className="art-api-shell">
          <div className="art-api-path"><span>CLIENT</span><i /><strong>API</strong><i /><span>SERVICE</span></div>
          <div className="art-terminal"><div className="art-terminal-bar"><b /><b /><b /><span>request / response</span></div><div className="art-terminal-content"><p><em>POST</em> /v1/process</p><p><span>200</span> &nbsp; application/json</p><div className="art-terminal-line long" /><div className="art-terminal-line medium" /><div className="art-terminal-line short" /></div></div>
        </div>
      )}
      {accent === 'lime' && (
        <div className="art-pipeline-shell">
          <div className="art-track"><span>01</span><i /><span>02</span><i /><span>03</span></div>
          <div className="art-env"><div><span className="art-env-dot" /> DEV <b>✓</b></div><div><span className="art-env-dot" /> QA <b>✓</b></div><div><span className="art-env-dot" /> PROD <b>✓</b></div></div>
          <span className="art-pipeline-caption">BUILD / TEST / DEPLOY</span>
        </div>
      )}
    </div>
  );
}
