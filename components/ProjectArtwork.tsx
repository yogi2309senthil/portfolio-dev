import type { Project } from '@/lib/projects';

type Props = { accent: Project['accent']; compact?: boolean };

export function ProjectArtwork({ accent, compact = false }: Props) {
  return (
    <div className={`project-art project-art--${accent} ${compact ? 'project-art--compact' : ''}`} aria-hidden="true">
      {accent === 'marigold' && (
        <>
          <div className="art-sheet art-document">
            <span className="art-title">financial_report.pdf</span>
            <div className="art-lines"><i /><i /><i /><i /><i /><i /></div>
            <span className="art-scan" />
          </div>
          <div className="art-sheet art-fields">
            <div><span>document_type</span><b>financial_statement</b></div>
            <div><span>fields</span><b>validated</b></div>
            <div><span>pipeline</span><b>complete</b></div>
          </div>
        </>
      )}
      {accent === 'orchid' && (
        <>
          <div className="art-route"><span>Client</span><i /><strong>API</strong><i /><span>Service</span></div>
          <div className="art-sheet art-request">
            <p><em>POST</em> /v1/process</p>
            <div className="art-lines"><i /><i /><i /></div>
            <p className="art-response"><b>200</b> application/json</p>
          </div>
        </>
      )}
      {accent === 'lagoon' && (
        <div className="art-sheet art-pipeline">
          <span className="art-title">BUILD / TEST / DEPLOY</span>
          <div className="art-stage"><span>Dev</span><i><b /></i></div>
          <div className="art-stage"><span>QA</span><i><b /></i></div>
          <div className="art-stage"><span>Prod</span><i><b /></i></div>
        </div>
      )}
    </div>
  );
}
