export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface AboutPillar {
  number: string;
  title: string;
  description: string;
}

export interface SkillCategory {
  number: string;
  title: string;
  skills: string[];
  accent: 'blue' | 'yellow' | 'grey';
}

export interface ProblemItem {
  id: number;
  number: string;
  category: string;
  statement: string;
  weight: number;
}

export interface ProjectItem {
  id: 'mace' | 'ai-arena' | 'restrogenie';
  shortName: string;
  fullName: string;
  status?: string;
  date?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  meta: string;
  description?: string;
}

export const PROFILE = {
  name: 'Ali Shaikh',
  brandMark: 'ALI.SHAIKH',
  roles: ['Agentic AI Developer', 'Python Backend Developer'],
  availability: 'Open to Opportunities',
  heroHeadline: 'Engineering Intelligent Systems.\nSolving Problems That Matter.',
  heroDescription:
    "I'm a Python developer exploring Agentic AI, multi-agent orchestration, intelligent search systems and backend engineering. I build practical AI-powered systems that transform complex workflows into actionable solutions.",
  expertiseIndicators: [
    'Agentic AI Engineering',
    'Python Backend Development',
    'AI-Powered Problem Solving',
  ],
  email: 'shkk.ali13@gmail.com',
  phone: '+91 8378986244',
  phoneHref: 'tel:+918378986244',
  linkedin: 'https://linkedin.com/in/ali-shaikh-polymath',
  linkedinDisplay: 'linkedin.com/in/ali-shaikh-polymath',
  github: 'https://github.com/developer-ali16',
  githubDisplay: 'github.com/developer-ali16',
  resumeUrl: '/assets/aistudio/Ai-Engi-AiiiSHkk_8ec11cba.pdf',
  resumeFileName: 'Ali_Shaikh_Agentic_AI_Resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'problems', label: 'Top 10 Problems', href: '#problems' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_CONTENT = {
  heading: 'Beyond Writing Code.',
  paragraphs: [
    "I'm a Python developer with freelance experience building backend services and integrating APIs. My current focus is Agentic AI, where I explore how intelligent agents can coordinate tasks, use tools, retrieve information and produce meaningful outcomes.",
    "I'm particularly interested in solving practical problems through AI engineering rather than building technology without a real purpose.",
  ],
  pillars: [
    {
      number: '01',
      title: 'Engineering',
      description: 'Python, backend systems and API development.',
    },
    {
      number: '02',
      title: 'Intelligence',
      description: 'AI agents, orchestration, RAG and LLM integration.',
    },
    {
      number: '03',
      title: 'Problem Solving',
      description: 'Identifying real-world challenges and exploring intelligent solutions.',
    },
  ] satisfies AboutPillar[],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: '01',
    title: 'Backend Engineering',
    skills: ['Python', 'FastAPI', 'REST APIs', 'Pydantic', 'SQLAlchemy', 'PostgreSQL', 'Redis'],
    accent: 'blue',
  },
  {
    number: '02',
    title: 'Agentic AI',
    skills: ['LangGraph', 'LangChain', 'Agent Orchestration', 'Tool Calling', 'Model Context Protocol (MCP)'],
    accent: 'yellow',
  },
  {
    number: '03',
    title: 'AI Search & Retrieval',
    skills: ['Retrieval-Augmented Generation (RAG)', 'Semantic Search', 'Vector Search', 'Pinecone'],
    accent: 'blue',
  },
  {
    number: '04',
    title: 'LLM Engineering',
    skills: ['Prompt Engineering', 'Model Evaluation', 'LLM Benchmarking', 'LangSmith', 'Google Gemini SDK'],
    accent: 'yellow',
  },
  {
    number: '05',
    title: 'Development Tools',
    skills: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman'],
    accent: 'grey',
  },
];

// Centralized editable focus-weight allocation (initial exploration focus, not measured severity).
export const TOP_PROBLEMS: ProblemItem[] = [
  {
    id: 1,
    number: '01',
    category: 'Automotive',
    statement:
      "Why can't first time used car buyers verify car histories, conditions and future maintenance costs?",
    weight: 14,
  },
  {
    id: 2,
    number: '02',
    category: 'Housing',
    statement:
      "Why can't renters access verified mold, pests or hazards before signing leases?",
    weight: 13,
  },
  {
    id: 3,
    number: '03',
    category: 'Healthcare',
    statement:
      'Why is caring for aging parents for sole earners across cities still fragmented & stressful?',
    weight: 12,
  },
  {
    id: 4,
    number: '04',
    category: 'Healthcare',
    statement: 'Why do teachers lack real time mental health support at work?',
    weight: 11,
  },
  {
    id: 5,
    number: '05',
    category: 'Career',
    statement: 'Why do STEM students face education loan anxiety from unclear costs in 2026?',
    weight: 10,
  },
  {
    id: 6,
    number: '06',
    category: 'Consumer Services',
    statement:
      'Why can’t consumers see verified kitchen safety standards on food delivery apps?',
    weight: 10,
  },
  {
    id: 7,
    number: '07',
    category: 'Hardware',
    statement: 'Why is connecting specialized hardware to laptops still unreliable and frustrating?',
    weight: 9,
  },
  {
    id: 8,
    number: '08',
    category: 'Healthcare',
    statement: 'Why is distinguishing sprains from fractures impossible without costly hospital visits?',
    weight: 8,
  },
  {
    id: 9,
    number: '09',
    category: 'Career',
    statement:
      'Why do people leaving formal education lack structure, mentorship and clear career guidance?',
    weight: 7,
  },
  {
    id: 10,
    number: '10',
    category: 'Healthcare',
    statement:
      "Why can't anxious people find trustworthy non-prescription sleep solutions easily?",
    weight: 6,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mace',
    shortName: 'MACE',
    fullName: 'Multi-Agent Coordination Engine',
    status: 'In Progress',
    description:
      'Developing a Python engine that coordinates AI agents to research questions and prepare reports.',
    highlights: [
      'Implemented a planner that splits questions into tasks.',
      'Runs independent tasks concurrently.',
      'Coordinates research workflows across agents.',
    ],
    technologies: ['Python', 'Agent Orchestration', 'Multi-Agent Systems'],
  },
  {
    id: 'ai-arena',
    shortName: 'AI Arena',
    fullName: 'LLM Evaluation Platform',
    date: 'October 2026',
    description:
      'Built an LLM benchmarking platform that compares responses from multiple models side by side.',
    highlights: [
      'Web interface displaying up to four LLM responses.',
      'Google Gemini SDK integration with an Express backend.',
      'Concurrent model requests.',
      'Response latency tracking.',
      'Token usage and throughput monitoring.',
    ],
    technologies: ['Google Gemini SDK', 'Express', 'LLM Evaluation', 'Benchmarking'],
  },
  {
    id: 'restrogenie',
    shortName: 'RestroGenie',
    fullName: 'WhatsApp Marketing Assistant',
    date: 'September 2026',
    description:
      'Built a prototype that drafts personalized WhatsApp marketing messages in Hinglish for restaurant customers.',
    highlights: [
      'Validated 17-column CSV imports.',
      'Grouped customers into six behavioral segments.',
      'Tested on 100 synthetic rows.',
      'Browser demo detected all 20 errors without false positives.',
    ],
    technologies: ['Python', 'APIs', 'CSV Validation', 'Customer Segmentation', 'AI Integration'],
    liveDemoUrl: 'https://restro-genz-z.netlify.app',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Freelance Python Developer',
    organization: 'Freelancer.com',
    period: 'Ongoing',
    description: 'Build backend services in Python and integrate APIs into client applications.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Dr. P.A. Inamdar University',
    location: 'Pune, India',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Oracle Agentic AI Certified Foundations Associate',
    meta: 'Valid: November 2026 – November 2028',
  },
  {
    title: 'MongoDB Overview: Core Concepts and Architecture',
    meta: 'December 2026',
  },
  {
    title: 'Neo4j Agent Memory Sprint — Pune, 2026',
    meta: 'Sprint Recognition · 2026',
    description:
      'Built graph-based memory workflows for AI agents during a sprint with Neo4j and hackFront India.',
  },
  {
    title: 'Google Skill Badges — 2026',
    meta: '2 Badges · 2026',
    description: 'Enterprise Agents and Use Cases. Create Your First Gemini Enterprise Application.',
  },
];
