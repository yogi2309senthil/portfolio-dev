import type { Project } from '@/lib/projects';

type Props = { accent: Project['accent']; compact?: boolean };

export function ProjectArtwork({ accent, compact = false }: Props) {
  return (
    <div className={`project-art project-art--${accent} ${compact ? 'project-art--compact' : ''}`} aria-hidden="true">
      {accent === 'cobalt' && (
        <>
          <div className="art-sheet art-document">
            <span className="art-title">financial_report.pdf</span>
            <div className="art-lines"><i /><i /><i /><i /><i /><i /></div>
            <span className="art-scan" />
          </div>
          <div className="art-code art-fields">
            <span>{'{'}</span>
            <span><em>&quot;document_type&quot;</em>: <b>&quot;financial_statement&quot;</b>,</span>
            <span><em>&quot;fields&quot;</em>: <b>&quot;validated&quot;</b>,</span>
            <span><em>&quot;pipeline&quot;</em>: <b>&quot;complete&quot;</b></span>
            <span>{'}'}<i className="caret" /></span>
          </div>
        </>
      )}
      {accent === 'orchid' && (
        <>
          <div className="art-route"><span>Client</span><i /><strong>API</strong><i /><span>Service</span></div>
          <div className="art-code art-request">
            <p><em>POST</em> /v1/process</p>
            <div className="art-lines"><i /><i /><i /></div>
            <p className="art-response"><b>200</b> application/json</p>
          </div>
        </>
      )}
      {accent === 'sunset' && (
        <div className="art-code art-pipeline">
          <span className="art-title">BUILD / TEST / DEPLOY</span>
          <div className="art-stage"><span>Dev</span><i><b /></i></div>
          <div className="art-stage"><span>QA</span><i><b /></i></div>
          <div className="art-stage"><span>Prod</span><i><b /></i></div>
        </div>
      )}
    </div>
  );
}
