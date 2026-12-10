// All content on the site comes from this file, which is taken from the CV
// (Varaprasad_Product_Engineer.docx). Edit here to update the website.

export const profile = {
  name: 'Karre Varaprasad',
  shortName: 'Varaprasad',
  role: 'Product QA Engineer',
  company: 'BridgeAI.co.uk Pvt Ltd',
  headline: 'Product QA Engineer | Manual Testing | Automation Testing | Playwright | API & Database Testing',
  intro:
    'I validate web applications and AI-driven workflows end to end: from test cases written against requirements, through UI, REST API and database checks, to production issues traced through logs and release sign-off.',
  location: 'Hyderabad, India',
  email: 'varaprasadkarre12@gmail.com',
  phone: '+91 80086 11415',
  phoneHref: '+918008611415',
  linkedin: 'https://www.linkedin.com/in/karre-varaprasad-168021350',
  linkedinLabel: 'linkedin.com/in/karre-varaprasad-168021350',
  github: 'https://github.com/varaprasadkarre12-dot',
  photo: './varaprasad-karre.webp',
  cv: './Varaprasad_Karre_CV.pdf',
  cvFileName: 'Varaprasad_Karre_CV.pdf',
};

export const summary =
  'Product QA Engineer experienced in validating web applications and AI-driven workflows through manual, functional, regression, integration, end-to-end, UAT, API and database testing. Skilled in designing test cases from requirements, managing defects in Jira, validating REST APIs using Postman, checking backend data with SQL, and creating UI automation with Playwright and TypeScript. Experienced in cross-system workflow validation, production issue investigation using logs and traces, root-cause analysis support, and release validation.';

export const highlights = [
  { value: '3', label: 'companies across QA, database and application support' },
  { value: '9', label: 'testing types, from smoke checks to UAT' },
  { value: 'DEV → PROD', label: 'validation across DEV, STG, UAT and authorised production' },
];

export type Role = {
  title: string;
  company: string;
  period: string;
  current?: boolean;
  summary: string;
  points: string[];
  tools: string[];
};

export const experience: Role[] = [
  {
    title: 'Product QA Engineer',
    company: 'BridgeAI.co.uk Pvt Ltd',
    period: 'Jul 2026 – Present',
    current: true,
    summary:
      'Quality for product features and AI-assisted workflows: test design, UI and API validation, data checks, defect investigation and release sign-off.',
    points: [
      'Design and execute test scenarios, test cases, regression suites and end-to-end validations for product features and AI-assisted workflows.',
      'Test booking and recommendation journeys, including viewing-slot availability, booking-state handling, customer intent, conversation continuity and fallback behaviour.',
      'Validate UI and REST API behaviour using Playwright, TypeScript, Postman and request/response payload inspection.',
      'Run SQL queries and inspect database records with PostgreSQL/MySQL and DBeaver to verify data integrity and cross-system synchronisation.',
      'Investigate defects using application logs, Google Cloud Logging, Cloud Trace and API responses, gathering evidence to support root-cause analysis.',
      'Create and track Jira defects with clear reproduction steps, expected versus actual results, screenshots or log evidence, and regression coverage.',
      'Perform DEV/STG/UAT and authorised production validation; verify fixes, document outcomes and support release and UAT sign-off.',
      'Maintain and review Playwright automation using TypeScript and the Page Object Model, working with developers and product stakeholders in Agile/Scrum.',
    ],
    tools: ['Playwright', 'TypeScript', 'Postman', 'REST APIs', 'PostgreSQL', 'MySQL', 'DBeaver', 'Google Cloud Logging', 'Cloud Trace', 'Jira', 'Agile/Scrum'],
  },
  {
    title: 'Database Support Analyst & Product Development',
    company: 'Cloud Seals Pvt Ltd',
    period: 'Jan 2025 – Jun 2026',
    summary: 'MySQL operations and data validation across environments, plus database support for product development.',
    points: [
      'Supported MySQL database operations across development, test and production environments, including monitoring, query troubleshooting and data validation.',
      'Used GCP Cloud SQL and database tools to investigate incidents, validate changes, and support deployment and release activities.',
      'Wrote and optimised SQL queries, checked data consistency, and supported schema changes and migration scripts under version control.',
      'Worked with Neo4j AuraDB and vector-database/AI use cases, supporting graph data relationships and data-backed product features.',
      'Collaborated with backend and frontend teams on API and database issues, documentation and product development support.',
    ],
    tools: ['MySQL', 'GCP Cloud SQL', 'SQL', 'Neo4j AuraDB', 'Vector databases', 'Git'],
  },
  {
    title: 'Technical Support Engineer',
    company: 'Eretail Cybertech Pvt Ltd',
    period: 'Jan 2024 – Jan 2025',
    summary: 'End-to-end application support for a warehouse management system.',
    points: [
      'Provided end-to-end application support for a warehouse management system, investigating incidents and resolving tickets within SLA timelines.',
      'Performed SQL-based data checks and query troubleshooting, supported API-related investigations, and coordinated with cross-functional teams.',
      'Documented recurring issues, troubleshooting steps and root-cause findings to improve support consistency.',
    ],
    tools: ['SQL', 'API investigation', 'Incident management', 'SLA tracking'],
  },
];

export type SkillGroup = { name: string; icon: 'test' | 'code' | 'data' | 'flow' | 'tools' | 'cloud'; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    name: 'Testing',
    icon: 'test',
    skills: ['Manual', 'Functional', 'Regression', 'Smoke', 'Integration', 'System', 'End-to-End', 'UAT', 'Exploratory'],
  },
  {
    name: 'Automation',
    icon: 'code',
    skills: ['Playwright', 'TypeScript', 'JavaScript', 'Page Object Model (POM)'],
  },
  {
    name: 'API & Data',
    icon: 'data',
    skills: ['Postman', 'REST APIs', 'JSON payload validation', 'SQL', 'PostgreSQL', 'MySQL', 'DBeaver', 'Neo4j AuraDB', 'GCP Cloud SQL'],
  },
  {
    name: 'QA & Delivery',
    icon: 'flow',
    skills: ['Test planning', 'Test-case design', 'Defect lifecycle', 'Root-cause analysis (RCA)', 'Release validation', 'UAT sign-off', 'Application support'],
  },
  {
    name: 'Tools',
    icon: 'tools',
    skills: ['Jira', 'Confluence', 'Bitbucket', 'Git', 'VS Code', 'Cursor', 'Claude', 'Agile/Scrum'],
  },
  {
    name: 'Monitoring & Platforms',
    icon: 'cloud',
    skills: ['Google Cloud Platform (GCP)', 'Google Cloud Logging', 'Cloud Trace', 'Atlas', 'ALTO', 'CRM Gateway'],
  },
];

export type Project = {
  name: string;
  context: string;
  overview: string;
  objective?: string;
  role?: string;
  work?: string[];
  workflow?: string[];
  tech: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: 'AI Booking & Recommendation Workflow QA',
    context: 'BridgeAI.co.uk · Current role',
    featured: true,
    overview:
      'Quality assurance for conversational, AI-driven property booking: customers ask about a property, check viewing availability, book a viewing and receive recommendations through a conversation.',
    objective:
      'Make sure the AI assistant books the right viewing, says the right thing and keeps the conversation coherent, and that what the customer sees matches what the backend systems actually recorded.',
    role: 'Product QA Engineer: test design, execution, defect investigation and release validation.',
    work: [
      'Tested conversational booking flows for properties: viewing availability, booking confirmation wording, recommendation relevance and conversation-state continuity.',
      'Verified each result against API responses, logs, traces and database records rather than the chat transcript alone.',
      'Covered booking-state handling, customer intent, conversation continuity and fallback behaviour in end-to-end and regression suites.',
      'Validated cross-system synchronisation across Atlas, ALTO and the CRM Gateway with SQL checks on backend data.',
      'Raised Jira defects with reproduction steps, expected versus actual results and log evidence, and re-verified fixes across DEV, STG and UAT.',
    ],
    workflow: ['Customer conversation', 'AI booking workflow', 'REST APIs', 'Database records', 'Logs & traces'],
    tech: ['Playwright', 'TypeScript', 'Postman', 'REST APIs', 'SQL', 'PostgreSQL', 'MySQL', 'DBeaver', 'Google Cloud Logging', 'Cloud Trace', 'Jira'],
  },
  {
    name: 'Hyderabad Blood Transfusion Council',
    context: 'Web application',
    overview:
      'An application for searching blood donors by location and availability, and for managing donor records.',
    tech: ['C#', 'ASP.NET', 'ADO.NET', 'SQL Server'],
  },
  {
    name: 'Stock Audit System',
    context: 'Web & mobile application',
    overview: 'An inventory audit application with both web and mobile interfaces.',
    tech: ['ASP.NET Core', 'SQL Server', 'Angular', 'Flutter', 'Bootstrap'],
  },
];

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
