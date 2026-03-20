export interface RoleBaseline {
  title: string
  category: string
  mustHave: string[]
  goodToHave: string[]
  starterProjects: string[]
}

export const ROLE_BASELINES: RoleBaseline[] = [
  {
    title: 'AI Product Manager',
    category: 'Product',
    mustHave: ['Prompt design', 'Product strategy', 'Experiment design', 'SQL basics', 'Stakeholder communication'],
    goodToHave: ['Python scripting', 'Model evaluation', 'User research', 'Roadmapping'],
    starterProjects: ['Build an AI feature PRD', 'Run an A/B test plan', 'Create a model quality scorecard'],
  },
  {
    title: 'ML Engineer',
    category: 'Engineering',
    mustHave: ['Python', 'Machine learning fundamentals', 'Feature engineering', 'Model deployment', 'Git'],
    goodToHave: ['MLOps', 'Docker', 'Cloud services', 'Monitoring'],
    starterProjects: ['Deploy a classifier API', 'Train and track 3 models', 'Add model drift monitoring'],
  },
  {
    title: 'Data Analyst',
    category: 'Analytics',
    mustHave: ['SQL', 'Data cleaning', 'Dashboards', 'Business storytelling', 'Spreadsheet fluency'],
    goodToHave: ['Python', 'A/B testing', 'Statistics', 'ETL basics'],
    starterProjects: ['Build a KPI dashboard', 'Write a cohort analysis report', 'Automate weekly metrics pull'],
  },
  {
    title: 'Prompt Engineer',
    category: 'AI Ops',
    mustHave: ['Prompt chaining', 'Evaluation frameworks', 'Context window management', 'Safety guidelines', 'Documentation'],
    goodToHave: ['RAG patterns', 'Vector search', 'Fine-tuning basics', 'TypeScript'],
    starterProjects: ['Design a prompt test harness', 'Ship a retrieval assistant', 'Create a hallucination checklist'],
  },
  {
    title: 'AI UX Designer',
    category: 'Design',
    mustHave: ['User flows', 'Conversation design', 'Prototyping', 'Accessibility', 'Information hierarchy'],
    goodToHave: ['Figma advanced components', 'Behavioral research', 'Prompt writing', 'Design systems'],
    starterProjects: ['Prototype AI onboarding flow', 'Design fallback/error UX', 'Run 5 moderated usability tests'],
  },
  {
    title: 'Backend Engineer (AI APIs)',
    category: 'Engineering',
    mustHave: ['TypeScript', 'API design', 'Authentication', 'Caching', 'Observability'],
    goodToHave: ['Cloudflare Workers', 'Queues', 'Rate limiting', 'Cost controls'],
    starterProjects: ['Ship a rate-limited inference API', 'Add structured logging', 'Build cost-per-request dashboard'],
  },
]

export const ROLE_TITLES = ROLE_BASELINES.map((role) => role.title)

export function getRoleBaseline(targetRole: string): RoleBaseline | undefined {
  return ROLE_BASELINES.find((role) => role.title.toLowerCase() === targetRole.toLowerCase())
}
