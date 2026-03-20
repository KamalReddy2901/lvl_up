import { useMemo, useState } from 'react'
import { analyzeSkillGap } from '../lib/ai'
import { loadHistory, saveHistoryEntry, clearHistory } from '../lib/storage'
import type { HistoryRecord, SkillGapResult, AnalyzerInput } from '../types/analyzer'
import { ResultDashboard } from '../components/ResultDashboard'
import { SkillGapForm } from '../components/SkillGapForm'

export function AnalyzerPage() {
  const [result, setResult] = useState<SkillGapResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [historyTick, setHistoryTick] = useState(0)

  const history = useMemo<HistoryRecord[]>(() => loadHistory(), [historyTick])

  async function handleAnalyze(input: AnalyzerInput): Promise<void> {
    setIsLoading(true)
    const nextResult = await analyzeSkillGap(input)
    saveHistoryEntry(input, nextResult)
    setResult(nextResult)
    setHistoryTick((value) => value + 1)
    setIsLoading(false)
  }

  function handleClearHistory(): void {
    clearHistory()
    setHistoryTick((value) => value + 1)
  }

  return (
    <div className="analyzer-grid">
      <SkillGapForm onSubmit={handleAnalyze} isLoading={isLoading} />

      <aside className="panel history-panel">
        <div className="history-header">
          <h2>Recent Analyses</h2>
          <button className="text-btn" onClick={handleClearHistory} type="button">
            Clear
          </button>
        </div>
        {history.length === 0 ? (
          <p className="muted">No analyses yet. Run your first one.</p>
        ) : (
          <ul className="history-list">
            {history.slice(0, 8).map((entry) => (
              <li key={entry.id}>
                <button className="history-item" type="button" onClick={() => setResult(entry.result)}>
                  <span>{entry.input.targetRole}</span>
                  <small>{entry.result.fitScore}/100</small>
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>

      {result ? (
        <ResultDashboard result={result} />
      ) : (
        <section className="panel empty-state">
          <h2>Your result dashboard will appear here</h2>
          <p className="muted">Submit your role and current skills to generate a gap report.</p>
        </section>
      )}
    </div>
  )
}
