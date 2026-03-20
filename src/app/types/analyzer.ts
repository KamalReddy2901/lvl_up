export interface AnalyzerInput {
  targetRole: string
  currentSkills: string[]
  experienceYears: number
  goalMonths: number
  context?: string
}

export interface GapItem {
  skill: string
  whyItMatters: string
  effort: 'Low' | 'Medium' | 'High'
}

export interface RoadmapMilestone {
  window: string
  focus: string
  outcomes: string[]
}

export interface SkillGapResult {
  targetRole: string
  fitScore: number
  summary: string
  strengths: string[]
  missingCritical: GapItem[]
  missingImportant: GapItem[]
  roadmap: RoadmapMilestone[]
  resources: string[]
  generatedAt: string
  engine: 'ai' | 'fallback'
}

export interface HistoryRecord {
  id: string
  input: AnalyzerInput
  result: SkillGapResult
}
