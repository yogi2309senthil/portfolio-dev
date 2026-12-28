export type Project = {
  slug: string;
  number: string;
  category: string;
  title: string;
  shortTitle: string;
  teaser: string;
  need: string;
  result: string;
  overview: string;
  role: string;
  emphasis: string;
  accent: 'cobalt' | 'midnight' | 'sky';
  stack: string[];
  highlights: { value: string; label: string }[];
  challenge: string;
  approach: string;
  architecture: { title: string; detail: string }[];
  decisions: { title: string; explanation: string }[];
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: 'document-intelligence',
    number: '01',
    category: 'DOCUMENT AI · FINANCE',
    title: 'Turning unstructured financial documents into usable data.',
    shortTitle: 'Financial Document Intelligence',
    teaser: 'A classification-to-extraction pipeline built to process high-volume financial documents reliably.',
    need: 'Financial files arrived in many types and layouts, and their data had to be checked before anyone could use it.',
    result: 'A pipeline that sorts, reads and validates files, with more than 100,000 documents processed.',
    overview:
      'Selected work from an enterprise document-intelligence programme: identifying incoming financial files, directing them to the appropriate extraction flow, and transforming document content into validated structured fields.',
    role: 'AI application development · backend engineering · client delivery',
    emphasis: '100,000+',
    accent: 'cobalt',
    stack: ['Python', 'LLMs', 'OCR', 'Pydantic', 'Async processing', 'Azure AI'],
    highlights: [
      { value: '100K+', label: 'documents processed across the pipeline' },
      { value: 'End-to-end', label: 'ingestion through validated storage' },
      { value: 'Resilience', label: 'batching, retries, confidence and failure tracking' },
    ],
    challenge:
      'Finance document workflows involve different document types, inconsistent layouts, and fields that must be interpreted and validated before downstream use. The processing flow needed clear routing and dependable handling at volume.',
    approach:
      'Implemented classification modules and an extraction pipeline connecting ingestion, OCR, LLM-based field extraction, schema validation, and storage. Reliability controls were designed into the processing flow rather than added as an afterthought.',
    architecture: [
      { title: 'Ingest', detail: 'Accept and organize incoming files' },
      { title: 'Classify', detail: 'Identify document type and route' },
      { title: 'Read', detail: 'Extract content with OCR' },
      { title: 'Extract', detail: 'Produce structured fields using LLMs' },
      { title: 'Validate', detail: 'Check output against defined schemas' },
      { title: 'Store', detail: 'Persist results and track failures' },
    ],
    decisions: [
      {
        title: 'Route before extraction',
        explanation:
          'A classification step identifies the document category and sends it to the appropriate extraction flow instead of treating every input identically.',
      },
      {
        title: 'Design for imperfect inputs',
        explanation:
          'Schema validation, confidence scoring, and failure tracking help make uncertain or incomplete outputs visible for downstream handling.',
      },
      {
        title: 'Handle workload spikes predictably',
        explanation:
          'Async batching and backoff retries help manage high-volume workloads and transient failures.',
      },
    ],
    outcome:
      'The document-intelligence pipeline processed well over one hundred thousand documents. Work covered the end-to-end flow and the operational patterns needed to maintain reliability at scale.',
  },
  {
    slug: 'api-integrations',
    number: '02',
    category: 'BACKEND · INTEGRATIONS',
    title: 'Connecting enterprise systems without fragile handoffs.',
    shortTitle: 'Enterprise API & Integrations',
    teaser: 'Async FastAPI services and third-party API connections designed around reliable data exchange.',
    need: 'Client workflows relied on outside services, each with its own data formats, logins and limits.',
    result: 'Documented APIs and integrations that handle limits, retries and errors in one consistent way.',
    overview:
      'A collection of production backend and integrations responsibilities: implementing service endpoints, validation and authentication, and connecting external systems to client workflows.',
    role: 'Backend engineering · integration delivery',
    emphasis: 'API-first',
    accent: 'midnight',
    stack: ['Python', 'FastAPI', 'Pydantic', 'REST', 'OAuth 2.0', 'C# / .NET'],
    highlights: [
      { value: 'Async', label: 'FastAPI services and background jobs' },
      { value: 'Typed', label: 'Pydantic request and response validation' },
      { value: 'Stable', label: 'rate limits, retry and error handling' },
    ],
    challenge:
      'External APIs and internal business workflows rarely share the same request models, authentication approaches, or operational limits. Integrations have to remain understandable when external calls fail or change.',
    approach:
      'Built async FastAPI services with validated interfaces, token-based authentication, background processing, versioned endpoints, and OpenAPI documentation. Integrated third-party REST APIs with explicit attention to authentication, rate limits, retries, and error mapping.',
    architecture: [
      { title: 'Request', detail: 'Versioned API endpoint' },
      { title: 'Validate', detail: 'Pydantic data contracts' },
      { title: 'Authorize', detail: 'Token-based access checks' },
      { title: 'Process', detail: 'Async service and background tasks' },
      { title: 'Integrate', detail: 'Third-party REST interfaces' },
      { title: 'Respond', detail: 'Normalized output or mapped errors' },
    ],
    decisions: [
      {
        title: 'Contracts before complexity',
        explanation:
          'Pydantic validation and versioned endpoints give clients explicit expectations and make API changes easier to manage.',
      },
      {
        title: 'Normalize external failures',
        explanation:
          'Authentication, rate limiting, retries, and error mapping keep third-party quirks from leaking directly into downstream client workflows.',
      },
      {
        title: 'Keep services inspectable',
        explanation:
          'Auto-generated OpenAPI documentation helps consumers understand endpoints and makes integration testing more straightforward.',
      },
    ],
    outcome:
      'Delivered backend services and external integrations supporting client workflows, including REST API implementation, authentication, asynchronous processing, and documented interfaces.',
  },
  {
    slug: 'azure-delivery',
    number: '03',
    category: 'CLOUD · PLATFORM',
    title: 'Making deployment a repeatable engineering practice.',
    shortTitle: 'Azure Delivery Pipelines',
    teaser: 'Multi-stage Azure DevOps YAML workflows bringing builds, tests, and deployment into one delivery path.',
    need: 'Every release needed the same build, test and deployment steps across separate environments.',
    result: 'Automated, repeatable releases across development, QA and production.',
    overview:
      'Selected platform engineering responsibilities focused on reproducible deployment, environment separation, secure configuration, and containerized services.',
    role: 'Cloud delivery · DevOps · release engineering',
    emphasis: 'Dev → Prod',
    accent: 'sky',
    stack: ['Azure DevOps', 'YAML', 'Docker', 'CI/CD', 'Variable groups', 'Service connections'],
    highlights: [
      { value: '3 stages', label: 'development, QA and production environments' },
      { value: 'YAML', label: 'pipeline configuration under source control' },
      { value: 'Docker', label: 'containerized application services' },
    ],
    challenge:
      'A dependable delivery process needs consistent build, test, and deployment steps across environments, without treating secrets or environment configuration as application code.',
    approach:
      'Configured multi-stage Azure DevOps YAML pipelines for building, testing, and deploying to development, QA, and production. Managed pipeline settings with variable groups, service connections, and secrets while containerizing services with Docker.',
    architecture: [
      { title: 'Commit', detail: 'Source-controlled changes' },
      { title: 'Build', detail: 'Pipeline build step' },
      { title: 'Test', detail: 'Automated validation step' },
      { title: 'Package', detail: 'Containerized service' },
      { title: 'QA', detail: 'Deployment to QA environment' },
      { title: 'Release', detail: 'Production deployment stage' },
    ],
    decisions: [
      {
        title: 'Keep environments explicit',
        explanation:
          'A staged delivery path separates development, QA, and production activities and makes deployment steps visible.',
      },
      {
        title: 'Separate code and configuration',
        explanation:
          'Variable groups, service connections, and secret settings keep environment-specific values out of application logic.',
      },
      {
        title: 'Package consistently',
        explanation:
          'Docker containerization provides a repeatable application artifact for the deployment flow.',
      },
    ],
    outcome:
      'Configured automated build, test, and deployment workflows across development, QA, and production, supporting repeatable releases of containerized services.',
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
