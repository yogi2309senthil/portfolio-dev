export const site = {
  name: 'Yogeshwaran Senthilkumar',
  shortName: 'Yogeshwaran',
  title: 'AI Application Developer & Forward Deployed Engineer',
  email: 'yogeshwarans.2309@gmail.com',
  location: 'Erode, Tamil Nadu, India',
  resumePath: '/Yogeshwaran_Senthilkumar_Public_Resume.pdf',
} as const;

/** What a client can hire me for, in their terms. */
export const services = [
  {
    title: 'Document automation',
    description: 'Turn incoming documents into checked, structured data. Files are sorted by type, read, extracted and validated, and anything uncertain is flagged.',
    tools: 'LLMs, OCR, Azure AI Document Intelligence, Python',
  },
  {
    title: 'APIs and integrations',
    description: 'Connect the systems you already use. Data moves between them automatically, and failures are retried and reported clearly.',
    tools: 'FastAPI, C# / .NET Core, REST, webhooks, OAuth 2.0',
  },
  {
    title: 'Cloud delivery',
    description: 'Set up a release process that builds, tests and deploys the same way every time, with secrets kept out of your code.',
    tools: 'Azure DevOps, Docker, Blob Storage',
  },
] as const;

export const workSteps = [
  { title: 'Understand', detail: 'I sit down with your team, map how the work happens today and turn your business rules into a clear specification.' },
  { title: 'Build', detail: 'I work in short cycles with regular demos, so you see progress early and your feedback shapes the next step.' },
  { title: 'Test together', detail: 'Your team tries it with real scenarios while I support them and fix what comes up.' },
  { title: 'Go live and improve', detail: 'I handle the rollout and keep refining it as people start using it.' },
] as const;

export const capabilities = [
  {
    title: 'Applied AI & document systems',
    description: 'LLM integration, OCR, financial document classification, structured extraction, schema validation, and RAG foundations.',
    skills: ['Azure OpenAI', 'Document Intelligence', 'LLMs', 'OCR', 'RAG'],
  },
  {
    title: 'Backend & integration engineering',
    description: 'FastAPI services, reliable API integrations, async workloads, authentication, and explicit data contracts.',
    skills: ['Python', 'FastAPI', 'Pydantic', 'REST', 'C# / .NET', 'SQL'],
  },
  {
    title: 'Cloud delivery & operations',
    description: 'Containerized releases, multi-stage pipelines, secure configuration, and production-minded failure handling.',
    skills: ['Azure DevOps', 'Docker', 'Blob Storage', 'CI/CD', 'Retries'],
  },
] as const;

export const experience = [
  {
    role: 'AI Application Developer',
    company: 'Payoda Technologies',
    period: 'Sep 2023 — Present',
    description:
      'Forward deployed on client-facing AI and document-automation programmes, working from requirements discovery and solution design through delivery, demonstrations, UAT, and rollout.',
  },
  {
    role: 'Software Engineering Intern',
    company: 'Payoda Technologies',
    period: 'Oct 2022 — Jul 2023',
    description:
      'Tested web applications through Agile sprints, documenting and tracking defects from discovery to resolution.',
  },
] as const;
