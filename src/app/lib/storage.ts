import type { HistoryRecord, SkillGapResult, AnalyzerInput } from '../types/analyzer'

const HISTORY_KEY = 'lvlup_history_v1'

export function loadHistory(): HistoryRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as HistoryRecord[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveHistoryEntry(input: AnalyzerInput, result: SkillGapResult): void {
  const existing = loadHistory()
  const next: HistoryRecord[] = [
    {
      id: crypto.randomUUID(),
      input,
      result,
    },
    ...existing,
  ].slice(0, 25)

  localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY)
}

export function getLatestResult(): SkillGapResult | null {
  const history = loadHistory()
  return history.length > 0 ? history[0].result : null
}
