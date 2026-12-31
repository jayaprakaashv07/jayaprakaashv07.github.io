// Personal details used by the home page, the resume page and the resume PDF.
// Edit them here once and every page updates.
export const profile = {
  name: 'Jayaprakaash V',
  title: 'AI & Workflow Automation Developer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'Jayaprakaashv07@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jayaprakaash-v-201220441/',
  github: 'https://github.com/jayaprakaashv07',
  resumeFile: '/resume/Jayaprakaash-V-Resume.pdf',
  description:
    'Jayaprakaash V is an AI and workflow automation developer in Chennai, building n8n, API and JavaScript workflows with clear rules and documented limits.',
};

export const resumeSummary =
  'Computer Science and Engineering graduate focused on AI-assisted workflow automation. Project experience across nine automation platforms, REST APIs, JavaScript and Node.js. Most recent work is a nine-workflow lead automation prototype in n8n, Supabase and OpenRouter, where a language model extracts facts and code makes the decisions. Looking for an early-career role in AI automation or workflow development.';

export const education = [
  {
    title: 'B.E. Computer Science and Engineering',
    place: 'Mailam Engineering College, Anna University',
    years: '2021–2024',
    note: 'CGPA 8.45 / 10',
  },
  {
    title: 'Higher Secondary Certificate',
    place: 'Montfort Matric Higher Secondary School, Villupuram',
    years: '2019–2020',
  },
  {
    title: 'Secondary School Leaving Certificate',
    place: 'Don Bosco Matric Higher Secondary School, Chennai',
    years: '2008–2018',
  },
];

export const languages = ['English', 'Tamil', 'Telugu'];

// "proof" is the folder name of a project that shows the skill in use.
export const skills: { group: string; items: string[]; learning?: string; proof: string[] }[] = [
  {
    group: 'Workflow automation',
    items: ['n8n', 'Zapier', 'Make.com', 'Activepieces', 'Pabbly Connect', 'Zoho Flow', 'Integrately', 'IFTTT', 'Retool'],
    proof: ['novamart-report-generator', 'payment-reminder-system'],
  },
  {
    group: 'AI and LLMs',
    items: ['OpenRouter', 'Prompt design', 'Structured JSON output', 'Injection checks', 'Human review steps'],
    proof: ['prewise-lead-automation'],
  },
  {
    group: 'APIs and integrations',
    items: ['REST APIs', 'Webhooks', 'Google Docs API', 'CoinGecko API', 'NewsAPI', 'Gmail', 'Slack', 'Telegram'],
    proof: ['bitcoin-price-intelligence', 'gold-price-alert'],
  },
  {
    group: 'Databases and data',
    items: ['Supabase', 'PostgreSQL', 'Airtable', 'Google Sheets', 'CSV', 'JSON'],
    proof: ['prewise-lead-automation', 'sales-report-generator'],
  },
  {
    group: 'Programming',
    items: ['JavaScript', 'Node.js', 'React', 'HTML', 'CSS'],
    learning: 'Python and Java at fundamentals level',
    proof: ['technova-report-generator', 'newshub'],
  },
  {
    group: 'Developer tools',
    items: ['GitHub', 'Vite', 'StackBlitz'],
    proof: ['prewise-lead-automation', 'newshub'],
  },
];

export const journey = [
  {
    when: '2021–2024',
    title: 'Computer Science and Engineering',
    text: 'Completed a B.E. at Mailam Engineering College, Anna University, with a CGPA of 8.45.',
  },
  {
    when: 'August 2026',
    title: 'From idea to interface',
    text: 'Wrote a product specification for SPAR AI and turned it into a dashboard prototype.',
    proof: 'spar-ai',
  },
  {
    when: 'November 2026',
    title: 'JavaScript and APIs',
    text: 'Worked through functions, error handling, files and API calls, ending with a Bitcoin price tracker that keeps its own history.',
    proof: 'bitcoin-price-intelligence',
  },
  {
    when: 'December 2026',
    title: 'Nine automation platforms',
    text: 'Built an automation on each platform to learn how triggers, field mapping, filters and schedules differ.',
    proof: 'payment-reminder-system',
  },
  {
    when: 'December 2026',
    title: 'A system instead of a single flow',
    text: 'Designed nine connected workflows for lead handling, with a database, a language model, scoring rules and human review.',
    proof: 'prewise-lead-automation',
  },
];
