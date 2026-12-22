export type AccentTone = 'cyan' | 'violet' | 'mixed';

export interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
  accent: AccentTone;
}

export interface TechCategory {
  id: string;
  label: string;
  title: string;
  tagline: string;
  code: string;
  featured?: boolean;
  accent: AccentTone;
  spanClass?: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  status?: string;
  summary: string;
  highlights: string[];
  architectureFocus: string[];
  tags: string[];
  accent: AccentTone;
}

export interface ArchitectureNode {
  label: string;
  sublabel: string;
  tone: AccentTone;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  accent: AccentTone;
  overview: string;
  challenge: string;
  solution: string[];
  architectureFlow: ArchitectureNode[];
  outcomes: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  fullName: string;
  institution: string;
  location: string;
  period: string;
  code: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialType: string;
  code: string;
  accent: AccentTone;
}

export const PROFILE = {
  name: 'Gaurav Jaiswal',
  initials: 'GJ',
  role: 'Senior Software Engineer',
  location: 'Hyderabad, IN',
  fullLocation: 'Manikonda | Hyderabad, 5000081',
  badge: '// SENIOR SOFTWARE ENGINEER • HYDERABAD, IN',
  headlineTop: 'Architecting Scalable',
  headlineAccent: '.NET Systems & AI-Native',
  headlineBottom: 'Platforms.',
  subheadline:
    '5+ years building enterprise microservices, cloud-native architectures across Azure & AWS, and intelligent solutions powered by LLMs, RAG, and MCP.',
  email: 'gauravjaiswal03@outlook.com',
  linkedin: 'https://www.linkedin.com/in/gaurav-jaiswal-0311/',
  linkedinLabel: 'linkedin.com/in/gaurav-jaiswal-0311',
  github: 'https://github.com/gaurav0397',
  githubLabel: 'github.com/gaurav0397',
  resumeUrl: '/Gaurav_Jaiswal_Resume.html',
  resumeFilename: 'Gaurav_Jaiswal_Resume.html',
};

export const IMPACT_METRICS: MetricItem[] = [
  {
    value: '5+ Years',
    label: 'Enterprise Software Engineering',
    sublabel: 'End-to-end architecture & delivery',
    accent: 'cyan',
  },
  {
    value: '3 Enterprises',
    label: 'ArcelorMittal · Accenture · TCS',
    sublabel: 'Global scale platforms',
    accent: 'mixed',
  },
  {
    value: 'Dual Cloud',
    label: 'Microsoft Azure & AWS',
    sublabel: 'Serverless, EKS & DevOps',
    accent: 'cyan',
  },
  {
    value: 'AI-Native',
    label: 'LLMs, RAG, MCP & Agents',
    sublabel: 'Production AI workflows',
    accent: 'violet',
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'ai',
    label: 'AI & GenAI',
    title: 'AI & Generative AI',
    tagline: 'Agentic workflows, semantic retrieval & protocol-driven orchestration',
    code: 'SYS.AI_CORE',
    featured: true,
    accent: 'violet',
    spanClass: 'lg:col-span-7',
    skills: [
      'LLMs',
      'RAG',
      'Model Context Protocol (MCP)',
      'AI Agents',
      'Prompt Engineering',
      'Vector Databases',
      'Embeddings',
      'Semantic Search',
      'Azure OpenAI Service',
      'AI Workflow Automation',
    ],
  },
  {
    id: 'backend',
    label: 'Core & Backend',
    title: 'Core & Backend',
    tagline: 'Clean, modular .NET systems built for high throughput & maintainability',
    code: 'SYS.BACKEND',
    accent: 'cyan',
    spanClass: 'lg:col-span-5',
    skills: [
      'C#',
      '.NET 10',
      '.NET Core',
      'ASP.NET',
      'Entity Framework Core',
      'RESTful APIs',
      'Microservices',
      'Clean Architecture',
      'CQRS',
      'DDD',
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    title: 'Cloud & DevOps',
    tagline: 'Dual-cloud serverless pipelines, containers & observable delivery',
    code: 'SYS.CLOUD',
    accent: 'cyan',
    spanClass: 'lg:col-span-5',
    skills: [
      'Azure ADF',
      'Azure APIM',
      'Azure DevOps',
      'Azure Functions',
      'Azure Web Apps',
      'App Insights',
      'AWS Lambda',
      'AWS EC2',
      'AWS S3',
      'AWS EKS',
      'CloudWatch',
    ],
  },
  {
    id: 'data',
    label: 'Data & Storage',
    title: 'Data & Storage',
    tagline: 'Relational modeling, high-throughput tuning & enterprise SQL',
    code: 'SYS.DATA',
    accent: 'mixed',
    spanClass: 'lg:col-span-3',
    skills: ['SQL Server', 'PostgreSQL', 'Oracle', 'PL/SQL'],
  },
  {
    id: 'frontend',
    label: 'Frontend & Tools',
    title: 'Frontend & Tools',
    tagline: 'Enterprise web interfaces & developer engineering toolchain',
    code: 'SYS.TOOLING',
    accent: 'cyan',
    spanClass: 'lg:col-span-4',
    skills: [
      'Angular',
      'JavaScript',
      'jQuery',
      'HTML/CSS',
      'Visual Studio',
      'VS Code',
      'Git',
      'TFS',
      'Postman',
      'SSMS',
      'TOAD',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'arcelormittal',
    role: 'Senior Software Engineer',
    company: 'ArcelorMittal',
    location: 'Hyderabad',
    period: 'Nov 2025 – Present',
    status: 'CURRENT',
    summary:
      'Leading Delivery Management initiatives within mission-critical Supply Chain Management platforms with embedded Generative AI capabilities.',
    highlights: [
      'Driving Delivery Management within Supply Chain Management platforms.',
      'Designing and maintaining enterprise-grade, cloud-native applications with AI integration.',
      'Leading PR reviews, enforcing engineering standards, solving complex bottlenecks, and collaborating with Product Owners & Business Analysts.',
    ],
    architectureFocus: [
      'AI-integrated microservices using Clean Architecture, CQRS & DDD',
      'Cross-functional alignment on technical roadmaps & release quality',
      'Reliability & latency optimization across distributed delivery workflows',
    ],
    tags: ['.NET 10', 'C#', 'Azure', 'LLMs', 'RAG', 'MCP', 'Angular'],
    accent: 'cyan',
  },
  {
    id: 'accenture',
    role: 'App Development Analyst',
    company: 'Accenture',
    location: 'Hyderabad',
    period: 'Jul 2024 – Oct 2025',
    summary:
      'Engineered dual-cloud serverless and containerized .NET Core platforms spanning Azure Functions, AWS Lambda, and EKS workloads.',
    highlights: [
      'Built scalable .NET Core backend systems and event-driven Azure Functions.',
      'Automated CI/CD with Azure DevOps and tuned PostgreSQL for high-throughput performance.',
      'Engineered serverless AWS Lambda functions and managed containerized services on AWS EKS monitored via CloudWatch.',
    ],
    architectureFocus: [
      'Event-driven asynchronous messaging across Azure & AWS',
      'PostgreSQL query plan optimization & indexing for sustained load',
      'Zero-downtime deployment pipelines & CloudWatch observability',
    ],
    tags: ['.NET Core', 'Azure Functions', 'Azure DevOps', 'PostgreSQL', 'AWS Lambda', 'AWS EKS'],
    accent: 'violet',
  },
  {
    id: 'tcs',
    role: 'Assistant Systems Engineer',
    company: 'Tata Consultancy Services',
    location: 'Kolkata',
    period: 'Aug 2021 – Jul 2024',
    summary:
      'Delivered resilient enterprise .NET applications, automated ETL orchestration, and governed API gateways for industrial operations.',
    highlights: [
      'Specialized in enterprise C#, ASP.NET, and .NET Core application development.',
      'Orchestrated data pipelines and APIs using Azure Data Factory (ADF), Azure API Management (APIM), and Azure DevOps.',
    ],
    architectureFocus: [
      'Multi-source ETL pipelines syncing external APIs into Azure SQL & Blob',
      'API lifecycle governance, rate limiting & security via APIM',
      'Enterprise release automation & production issue resolution',
    ],
    tags: ['C#', 'ASP.NET', '.NET Core', 'Azure ADF', 'Azure APIM', 'SQL Server'],
    accent: 'mixed',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'scm-ai',
    code: 'CASE // 01',
    title: 'Supply Chain Management Platform',
    subtitle: 'Enterprise • AI-Integrated',
    category: 'AI-Native Microservices',
    accent: 'violet',
    overview:
      'An enterprise-grade Supply Chain Management ecosystem unifying delivery orchestration, domain-driven .NET 10 microservices, and autonomous AI workflows.',
    challenge:
      'Complex supply chain operations relied on fragmented logistics records and manual status triage, causing slow exception handling and delayed operational decisions.',
    solution: [
      'Built with C#, .NET 10, Angular, Clean Architecture, CQRS, DDD, and event-driven microservices.',
      'Integrated LLMs, RAG, MCP, AI agents, embeddings, and vector databases for intelligent workflow automation.',
      'Exposed structured domain tools over Model Context Protocol (MCP) so AI agents safely retrieve live operational context.',
      'Decoupled read/write paths via CQRS to keep dashboards responsive while background workers process domain events.',
    ],
    architectureFlow: [
      { label: 'Angular UI', sublabel: 'Ops Console', tone: 'cyan' },
      { label: '.NET 10 APIs', sublabel: 'CQRS / DDD', tone: 'cyan' },
      { label: 'MCP Layer', sublabel: 'Agent Tools', tone: 'violet' },
      { label: 'RAG + Vector', sublabel: 'Embeddings', tone: 'violet' },
    ],
    outcomes: [
      'Unified real-time delivery tracking with semantic AI search across operational knowledge',
      'Modular Clean Architecture enabling independent service evolution and rigorous PR standards',
      'Streamlined exception triage through governed AI workflow automation',
    ],
    tags: ['.NET 10', 'C#', 'Angular', 'CQRS', 'DDD', 'LLMs', 'RAG', 'MCP', 'Vector DB'],
  },
  {
    id: 'training-platform',
    code: 'CASE // 02',
    title: 'Employee Training & Learning Platform',
    subtitle: 'Cloud-Native • Serverless',
    category: 'Dual-Cloud Architecture',
    accent: 'cyan',
    overview:
      'A scalable dual-cloud learning backend blending event-driven serverless execution with containerized microservices and end-to-end telemetry.',
    challenge:
      'Spiky enrollment cycles and concurrent learning workloads demanded elastic scaling without over-provisioning persistent compute or sacrificing observability.',
    solution: [
      'Scalable .NET Core & EF Core backend with secure RESTful APIs and Azure Application Insights telemetry.',
      'Combined AWS Lambda serverless execution with containerized workloads in AWS EKS and CloudWatch monitoring.',
      'Automated build, test, and rollout stages using CI/CD pipelines with strict health-check verification.',
    ],
    architectureFlow: [
      { label: 'API Gateway', sublabel: 'Auth & TLS', tone: 'cyan' },
      { label: 'AWS Lambda', sublabel: 'Event Tasks', tone: 'violet' },
      { label: 'AWS EKS', sublabel: '.NET Core', tone: 'cyan' },
      { label: 'Observability', sublabel: 'App Insights', tone: 'mixed' },
    ],
    outcomes: [
      'Elastic burst handling during peak enterprise training windows',
      'Full-stack distributed tracing across Azure App Insights and AWS CloudWatch',
      'Reduced operational overhead via serverless automation for asynchronous jobs',
    ],
    tags: ['.NET Core', 'EF Core', 'REST APIs', 'AWS Lambda', 'AWS EKS', 'CloudWatch', 'App Insights'],
  },
  {
    id: 'industrial-etl',
    code: 'CASE // 03',
    title: 'Industrial Operations & ETL Intranet Suite',
    subtitle: 'US Aluminum Extraction Client',
    category: 'Enterprise Data & Web',
    accent: 'mixed',
    overview:
      'A suite of production, logistics, and compliance intranet applications paired with automated Azure Data Factory ETL pipelines for a US aluminum extraction leader.',
    challenge:
      'Plant production metrics, third-party logistics feeds, and compliance documents lived across disconnected silos with manual reconciliation cycles.',
    solution: [
      'Production, logistics, and compliance web apps powered by ASP.NET Core & Entity Framework.',
      'Orchestrated Azure Data Factory (ADF) ETL pipelines syncing third-party APIs into Azure SQL Database and Blob Storage.',
      'Standardized API governance and integration contracts through Azure API Management (APIM).',
    ],
    architectureFlow: [
      { label: '3rd-Party APIs', sublabel: 'Logistics Feeds', tone: 'cyan' },
      { label: 'Azure ADF', sublabel: 'ETL Pipelines', tone: 'violet' },
      { label: 'Azure SQL', sublabel: '& Blob Storage', tone: 'cyan' },
      { label: 'Intranet Suite', sublabel: 'ASP.NET Core', tone: 'mixed' },
    ],
    outcomes: [
      'Automated ingestion from external APIs into centralized Azure SQL & Blob Storage',
      'Improved plant-level visibility across production, logistics, and compliance modules',
      'Reliable scheduled pipelines reducing manual reconciliation effort',
    ],
    tags: ['ASP.NET Core', 'Entity Framework', 'Azure ADF', 'Azure APIM', 'Azure SQL', 'Blob Storage'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'MCA',
    fullName: 'Master of Computer Applications',
    institution: 'SASTRA University',
    location: 'Thanjavur',
    period: '2022 – 2024',
    code: 'EDU // 01',
  },
  {
    degree: 'BCA',
    fullName: 'Bachelor of Computer Applications',
    institution: 'Punjab Technical University',
    location: 'Jalandhar',
    period: '2018 – 2021',
    code: 'EDU // 02',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    credentialType: 'AZ-900 • Cloud Foundations',
    code: 'CERT // MS-AZ900',
    accent: 'cyan',
  },
  {
    title: 'Foundational C# with Microsoft',
    issuer: 'Microsoft & freeCodeCamp',
    credentialType: 'Verified .NET Credential',
    code: 'CERT // MS-CSHARP',
    accent: 'violet',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
