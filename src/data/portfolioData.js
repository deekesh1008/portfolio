import { LINKS } from './links';

// ============================================================================
// Portfolio Data Configuration for Deekesh Meena
// External URLs are managed centrally in src/data/links.js
// ============================================================================

export const PROFILE = {
  name: 'Deekesh Meena',
  initials: 'DM',
  role: 'Data Engineer',
  photoUrl: '/profile.png',
  headline:
    'Building scalable ETL data pipelines, SQL analytics, and production RAG/LLM workflows.',
  location: 'Bhopal (M.P.)',
  email: LINKS.contact.email,
  mailtoHref: LINKS.contact.mailtoOpportunity,
  phone: '+91-787-951-2082',
  phoneHref: LINKS.contact.phoneHref,
  availability: 'Open to Work',
  openToRoles: ['Data Engineer', 'AI Engineer', 'Python Developer', 'FastAPI Developer'],
  summary:
    'B.Tech AI-ML student experienced in building scalable ETL data pipelines, SQL analytics, and production RAG/LLM workflows using Python, FastAPI, LangChain, and MySQL/PostgreSQL. Skilled at turning raw multi-source data into reliable datasets and intelligent backend APIs.',
  links: {
    linkedin: LINKS.social.linkedin,
    github: LINKS.social.github,
  },
  metrics: [
    { label: 'Records Processed', value: '212K+', detail: 'Validated across SQL & web pipelines' },
    { label: 'Core Stack', value: 'Python · SQL', detail: 'ETL, FastAPI, PostgreSQL & MySQL' },
    { label: 'AI & RAG', value: 'LangChain · FAISS', detail: 'LangGraph, Groq LLM & Hugging Face' },
    { label: 'B.Tech CGPA', value: '7.52 / 10', detail: 'AI & ML (2023 – 2027)' },
  ],
  pipelineStages: [
    {
      id: 'ingest',
      step: '01',
      label: 'Ingest',
      tools: 'Python · Requests · BeautifulSoup · Playwright',
      summary: 'Automated multi-source extraction across APIs, PDFs, emails, and web portals.',
      snippet: 'raw = extract(sources=["web", "pdf", "email", "sql"])',
    },
    {
      id: 'validate',
      step: '02',
      label: 'Validate',
      tools: 'Pandas · SQL · Power Query · Schema Checks',
      summary: 'Deduplication, null handling, type normalization, and anomaly resolution.',
      snippet: 'clean = validate_schema(raw, dedupe=True, strict=True)',
    },
    {
      id: 'store',
      step: '03',
      label: 'Warehouse',
      tools: 'PostgreSQL (Supabase) · MySQL · SQLAlchemy · FAISS',
      summary: 'Relational schema design, CTE/window analytics, and vector embeddings.',
      snippet: 'load_warehouse(clean, targets=["postgres", "mysql", "faiss"])',
    },
    {
      id: 'serve',
      step: '04',
      label: 'Serve & AI',
      tools: 'FastAPI · LangChain · LangGraph · Groq LLM · Power BI',
      summary: 'Context-grounded RAG APIs, automated DB workflows, and real-time BI.',
      snippet: 'serve(api="fastapi", rag="langgraph+groq", bi="power_bi")',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'data-engineering',
    title: 'Data Engineering & Analytics',
    icon: 'Database',
    accent: 'cyan',
    skills: [
      'ETL Pipelines',
      'Data Ingestion',
      'Data Extraction',
      'Data Cleaning',
      'Data Preprocessing',
      'Data Transformation',
      'Data Validation',
      'Data Quality',
      'Schema Design',
    ],
  },
  {
    id: 'ai',
    title: 'AI',
    icon: 'Sparkles',
    accent: 'violet',
    skills: [
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'Prompt Engineering',
      'AI Automation',
    ],
  },
  {
    id: 'frameworks-libraries',
    title: 'Frameworks & Libraries',
    icon: 'Layers',
    accent: 'sky',
    skills: [
      'LangChain',
      'LangGraph',
      'FAISS',
      'Hugging Face',
      'Pandas',
      'Requests',
      'BeautifulSoup',
      'Playwright',
      'SQLAlchemy',
      'FastAPI',
    ],
  },
  {
    id: 'programming-querying',
    title: 'Programming & Querying',
    icon: 'Terminal',
    accent: 'emerald',
    skills: ['Python', 'SQL (Joins, CTEs, Window Functions)'],
  },
  {
    id: 'backend-frontend-bi',
    title: 'Backend, Frontend & BI',
    icon: 'Server',
    accent: 'indigo',
    skills: [
      'FastAPI',
      'MySQL',
      'PostgreSQL/Supabase',
      'Power BI',
      'Power Query',
      'HTML',
      'CSS',
    ],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    icon: 'Wrench',
    accent: 'amber',
    skills: ['Git', 'GitHub', 'VS Code', 'Google Colab', 'MySQL Workbench'],
  },
];

export const PROJECTS = [
  {
    id: 'multi-source-analytics-dashboard',
    title: 'Web Scraping & Multi-Source Data Analytics Dashboard',
    period: 'Dec 2026',
    category: 'Data Engineering',
    showcaseStatus: 'LIVE ON RENDER',
    metricPills: ['62,000+ Records', '112 Listings'],
    pipelinePreview: ['Web Sources', 'Python ETL', 'Supabase', 'Render UI'],
    impactMetric: '62,000+ Records · 112 Cruise Listings',
    shortSummary:
      'Multi-source ETL pipeline extracting and validating cruise and ingredient datasets into Supabase PostgreSQL, paired with a real-time Render analytics dashboard.',
    architectureFlow: [
      'Multi-Source Web Extraction (Python, Requests)',
      'Pandas Cleaning & Schema Validation',
      'Supabase PostgreSQL + REST APIs',
      'Real-Time Dashboard & CSV Export (Render)',
    ],
    highlights: [
      'Extracted, cleaned, and structured multi-source web data from Disney Cruise Line and Ingredients Network using Python, Pandas, and Requests, validating metrics across 112 cruise listings and 62,000+ ingredient and product records.',
      'Engineered a cloud data pipeline integrating Supabase (PostgreSQL / REST APIs) for structured storage, programmatic filtering, and automated CSV export.',
      'Built and deployed an interactive full-stack analytics web dashboard on Render to query and visualize scraped datasets in real time.',
    ],
    engineeringNotes: [
      'Web page structure and source availability can change; normalize extracted fields and validate required values before loading records.',
      'The dashboard depends on the freshness of the scraped dataset and Supabase availability, trading always-current source data for a queryable, structured snapshot.',
    ],
    techStack: [
      'Python',
      'Pandas',
      'Requests',
      'Supabase',
      'PostgreSQL',
      'REST APIs',
      'Render',
    ],
    links: LINKS.projects.multiSourceAnalytics,
  },
  {
    id: 'aivoa-vendor-complaint-system',
    title: 'AIVOA: AI-Powered Vendor Complaint Management System',
    period: 'Aug 2026 – Sep 2026',
    category: 'AI & FastAPI',
    showcaseStatus: 'LANGGRAPH + FASTAPI',
    metricPills: ['PDF + Email + Text', 'Structured Extraction'],
    pipelinePreview: ['PDF / Email', 'LangGraph', 'MySQL', 'React UI'],
    impactMetric: 'Multi-Modal Intake · LangGraph + FastAPI',
    shortSummary:
      'LLM-driven business automation platform ingesting PDFs, emails, and text to extract structured entities and execute natural-language MySQL updates via FastAPI.',
    architectureFlow: [
      'PDF / Email / Text Intake',
      'LangGraph + Groq LLM Structured Extraction',
      'FastAPI & SQLAlchemy Validation Layer',
      'MySQL Persistence + React.js UI',
    ],
    highlights: [
      'Developed an AI-powered business automation system for complaint intake, structured data extraction, and database record updates using LLM workflows.',
      'Implemented AI workflow automation using LangGraph, Groq LLMs, and Python to process PDF, text, and email inputs and support natural-language database updates.',
      'Built and integrated REST APIs using FastAPI, MySQL, and SQLAlchemy with a React.js frontend for persistent data storage and intelligent web application functionality.',
    ],
    engineeringNotes: [
      'LLM extraction is probabilistic; validate structured fields and business constraints before applying natural-language requests to persistent records.',
      'A workflow graph makes intake and update steps explicit, while adding model/API calls introduces latency and external-service availability as dependencies.',
    ],
    techStack: [
      'Python',
      'LangGraph',
      'Groq LLMs',
      'FastAPI',
      'SQLAlchemy',
      'MySQL',
      'React.js',
    ],
    links: LINKS.projects.aivoa,
  },
  {
    id: 'multi-source-ai-chat-assistant',
    title: 'Multi-Source AI Chat Assistant',
    period: 'May 2026 – Jun 2026',
    category: 'AI & FastAPI',
    showcaseStatus: 'RAG + FAISS',
    metricPills: ['PDF + YouTube', 'FAISS Vector Search'],
    pipelinePreview: ['PDF / YouTube', 'LangChain', 'FAISS', 'Groq LLM'],
    impactMetric: 'RAG Pipeline · PDF, YouTube & General Q&A',
    shortSummary:
      'Interactive Generative AI chatbot powered by a LangChain + FAISS RAG pipeline and Groq LLM APIs for querying and summarizing PDFs, YouTube videos, and general topics.',
    architectureFlow: [
      'PDF / YouTube / Text Ingestion',
      'Hugging Face Embeddings + FAISS Vector Store',
      'LangChain Semantic Retrieval',
      'Groq LLM Context-Grounded Response',
    ],
    highlights: [
      'Developed and deployed an interactive Generative AI chatbot using Python for querying and summarizing PDFs, YouTube videos, and general queries.',
      'Implemented a Retrieval-Augmented Generation (RAG) pipeline using LangChain, FAISS, and Hugging Face embeddings for semantic search and context retrieval.',
      'Integrated Groq LLM APIs and applied Prompt Engineering to generate context-grounded responses from retrieved information.',
    ],
    engineeringNotes: [
      'Answer quality for document and video queries is bounded by source extraction, chunking, and retrieval relevance; general questions follow a different grounding path.',
      'FAISS enables local vector search, while keeping embeddings useful requires rebuilding or refreshing the index when source content changes.',
    ],
    techStack: [
      'Python',
      'LangChain',
      'FAISS',
      'Hugging Face',
      'Groq LLM',
      'RAG',
      'Prompt Engineering',
    ],
    links: LINKS.projects.multiSourceAiChat,
  },
  {
    id: 'super-mart-sales-analytics',
    title: 'Super Mart Sales Analytics Dashboard',
    period: 'Apr 2026',
    category: 'Analytics & BI',
    showcaseStatus: 'SQL + POWER BI',
    metricPills: ['150K+ SQL Rows', '12 KPI Cards'],
    pipelinePreview: ['Retail Data', 'SQL Analytics', 'KPI Model', 'Power BI'],
    impactMetric: '150K+ Records · 12 KPI Cards',
    shortSummary:
      'Analytical SQL querying across 150K+ retail records using joins, CTEs, and window functions, feeding a 12-KPI executive Power BI dashboard.',
    architectureFlow: [
      'Multi-Source Retail Datasets',
      'SQL Joins, CTEs & Window Functions',
      'Power Query & Aggregated KPI Model',
      'Interactive Power BI (12 KPI Cards)',
    ],
    highlights: [
      'Queried and analyzed 150K+ records using SQL joins, CTEs, and window functions across multiple data sources.',
      'Built an interactive Power BI dashboard with 12 KPI cards to monitor sales trends, profit distribution, regional performance, and customer feedback.',
    ],
    engineeringNotes: [
      'Join cardinality can inflate totals when source tables have different grains; validate row counts and KPI definitions before publishing aggregations.',
      'Pre-aggregated dashboard metrics improve readability and reporting performance, but limit analysis to the dimensions represented in the model.',
    ],
    techStack: [
      'SQL',
      'CTEs & Window Functions',
      'Power BI',
      'Power Query',
      'Data Modeling',
      'KPI Design',
    ],
    links: LINKS.projects.superMartAnalytics,
  },
];

export const EXPERIENCE = [
  {
    role: 'Data Engineer Intern',
    company: 'E-Suvidha Technologies',
    period: 'Apr 2025 – Jul 2025',
    type: 'Internship',
    location: 'India',
    highlights: [
      'Performed data extraction, cleaning, and transformation using Python and SQL to prepare structured datasets for analytics.',
      'Worked on ETL workflows to extract data from multiple sources, process raw datasets, and load structured data into MySQL databases.',
      'Performed data validation and quality checks by handling missing values, removing duplicate records, and resolving data inconsistencies.',
    ],
    architectureFlow: [
      'Source Data',
      'Python / SQL Extraction',
      'Cleaning & Transformation',
      'Validation & Quality Checks',
      'MySQL Load',
    ],
    engineeringNotes: [
      'Quality checks focused on missing values, duplicate records, and inconsistent fields before data was loaded into MySQL.',
      'Cleaning rules must balance consistent downstream data with preserving source meaning; transformation assumptions should be checked against the source.',
    ],
    tags: ['Python', 'SQL', 'ETL Workflows', 'MySQL', 'Data Validation', 'Data Quality'],
  },
];

export const CERTIFICATIONS_AND_AWARDS = [
  {
    title: 'Oracle Certified AI Foundations Associate',
    issuer: 'Oracle University',
    type: 'Certification',
    badge: 'Certified',
    credentialUrl: LINKS.credentials.oracleAiFoundations,
  },
  {
    title: 'Object-Oriented Programming (Elite)',
    issuer: 'NPTEL',
    type: 'Certification',
    badge: 'Elite',
    credentialUrl: LINKS.credentials.nptelOop,
  },
  {
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    type: 'Certification',
    badge: 'Verified Skill',
    credentialUrl: LINKS.credentials.hackerrankSql,
  },
  {
    title: 'Secured 2nd Place in the Code Clash Coding Competition',
    issuer: 'Bansal Group of Institutes',
    type: 'Award',
    badge: 'Runner-Up',
    credentialUrl: LINKS.credentials.codeClash,
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Artificial Intelligence and Machine Learning',
    institution: 'Bansal Institute of Research and Technology Science, Bhopal (M.P.)',
    affiliation: 'RGPV University',
    period: 'Sep 2023 – Sep 2027',
    score: 'CGPA: 7.52/10',
  },
  {
    degree: 'Senior Secondary (XII), MPBSE',
    institution: 'S.S.R. Higher Secondary School, Vidisha',
    affiliation: 'MPBSE',
    period: '2023',
    score: '70.6%',
  },
  {
    degree: 'Secondary (X), MPBSE',
    institution: 'S.S.R. Higher Secondary School, Vidisha',
    affiliation: 'MPBSE',
    period: '2021',
    score: '87.0%',
  },
];
