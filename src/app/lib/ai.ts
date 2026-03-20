import { z } from 'zod'
import { getRoleBaseline } from '../data/roles'
import type { AnalyzerInput, GapItem, SkillGapResult } from '../types/analyzer'

const resultSchema = z.object({
  targetRole: z.string(),
  fitScore: z.number().min(0).max(100),
  summary: z.string(),
  strengths: z.array(z.string()),
  missingCritical: z.array(
    z.object({
      skill: z.string(),
      whyItMatters: z.string(),
      effort: z.enum(['Low', 'Medium', 'High']),
    }),
  ),
  missingImportant: z.array(
    z.object({
      skill: z.string(),
      whyItMatters: z.string(),
      effort: z.enum(['Low', 'Medium', 'High']),
    }),
  ),
  roadmap: z.array(
    z.object({
      window: z.string(),
      focus: z.string(),
      outcomes: z.array(z.string()),
    }),
  ),
  resources: z.array(z.string()),
})

function normalizeSkills(skills: string[]): string[] {
  return skills.map((skill) => skill.trim().toLowerCase()).filter(Boolean)
}

function buildMissing(required: string[], existing: string[]): GapItem[] {
  return required
    .filter((skill) => !existing.includes(skill.toLowerCase()))
    .map((skill, index) => ({
      skill,
      whyItMatters: `This is repeatedly requested in ${skill.includes('AI') ? 'AI' : 'job'} postings for this role.`,
      effort: index < 2 ? 'High' : 'Medium',
    }))
}

function createFallbackResult(input: AnalyzerInput): SkillGapResult {
  const baseline = getRoleBaseline(input.targetRole)
  const normalized = normalizeSkills(input.currentSkills)

  if (!baseline) {
    return {
      targetRole: input.targetRole,
      fitScore: Math.max(20, 65 - input.currentSkills.length * 3),
      summary: 'You have a starting foundation. Focus on role-specific execution projects over the next 90 days.',
      strengths: input.currentSkills.slice(0, 4),
      missingCritical: [
        { skill: 'Role fundamentals', whyItMatters: 'Core concepts are expected in interviews and screening tasks.', effort: 'High' },
        { skill: 'Portfolio project', whyItMatters: 'Projects prove practical readiness beyond theory.', effort: 'High' },
      ],
      missingImportant: [
        { skill: 'Communication of trade-offs', whyItMatters: 'Decision clarity is required in team environments.', effort: 'Medium' },
      ],
      roadmap: [
        {
          window: 'Days 1-30',
          focus: 'Foundation sprint',
          outcomes: ['Complete one structured course', 'Document weekly notes', 'Ship first mini-project'],
        },
        {
          window: 'Days 31-60',
          focus: 'Execution sprint',
          outcomes: ['Build a portfolio-grade project', 'Publish a short case study', 'Practice 20 role questions'],
        },
        {
          window: 'Days 61-90',
          focus: 'Interview sprint',
          outcomes: ['Polish resume with outcomes', 'Run mock interviews', 'Apply to 25 targeted roles'],
        },
      ],
      resources: ['Coursera role pathway', 'Official docs', 'YouTube deep-dive playlists'],
      generatedAt: new Date().toISOString(),
      engine: 'fallback',
    }
  }

  const missingCritical = buildMissing(baseline.mustHave, normalized)
  const missingImportant = buildMissing(baseline.goodToHave, normalized)
  const strengths = baseline.mustHave.filter((skill) => normalized.includes(skill.toLowerCase())).slice(0, 5)

  const covered = baseline.mustHave.length - missingCritical.length
  const fitScore = Math.max(18, Math.min(95, Math.round((covered / baseline.mustHave.length) * 100 - missingImportant.length * 3 + input.experienceYears * 2)))

  return {
    targetRole: baseline.title,
    fitScore,
    summary:
      fitScore > 70
        ? 'You are close to interview-ready. Prioritize proof-of-work and advanced project depth.'
        : 'You are in build mode. Close critical skill gaps first, then move into portfolio execution.',
    strengths: strengths.length > 0 ? strengths : input.currentSkills.slice(0, 4),
    missingCritical,
    missingImportant,
    roadmap: [
      {
        window: 'Days 1-30',
        focus: 'Critical gap closure',
        outcomes: missingCritical.slice(0, 2).map((item) => `Learn and apply ${item.skill} in a mini build`),
      },
      {
        window: 'Days 31-60',
        focus: 'Portfolio evidence',
        outcomes: baseline.starterProjects.slice(0, 2),
      },
      {
        window: 'Days 61-90',
        focus: 'Interview readiness',
        outcomes: ['Create a one-page skill narrative', 'Complete 3 mock interviews', 'Apply with targeted resume variants'],
      },
    ],
    resources: ['Roadmap.sh', 'Role-specific newsletters', 'GitHub project templates'],
    generatedAt: new Date().toISOString(),
    engine: 'fallback',
  }
}

function getProxyUrl(): string {
  const base = import.meta.env.VITE_AI_PROXY_URL
  return base ? `${base.replace(/\/$/, '')}/api/analyze` : ''
}

export async function analyzeSkillGap(input: AnalyzerInput): Promise<SkillGapResult> {
  const proxyUrl = getProxyUrl()

  if (!proxyUrl) {
    return createFallbackResult(input)
  }

  try {
    const response = await fetch(proxyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    })

    if (!response.ok) {
      return createFallbackResult(input)
    }

    const data = (await response.json()) as unknown
    const parsed = resultSchema.parse(data)

    return {
      ...parsed,
      generatedAt: new Date().toISOString(),
      engine: 'ai',
    }
  } catch {
    return createFallbackResult(input)
  }
}
