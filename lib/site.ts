export const site = {
  name: 'Yogeshwaran Senthilkumar',
  shortName: 'Yogeshwaran',
  title: 'AI Application Developer & Forward Deployed Engineer',
  email: 'yogeshwarans.2309@gmail.com',
  location: 'Erode, Tamil Nadu, India',
  resumePath: '/Yogeshwaran_Senthilkumar_Public_Resume.pdf',
} as const;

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
