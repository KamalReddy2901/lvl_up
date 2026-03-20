import { getLatestResult } from '../lib/storage'

export function LearningPathPage() {
  const latest = getLatestResult()

  if (!latest) {
    return (
      <section className="panel empty-state">
        <h1>Learning Path</h1>
        <p className="muted">Run one analysis first and your personal roadmap will appear here.</p>
      </section>
    )
  }

  return (
    <section className="page-stack">
      <header>
        <p className="eyebrow">Personal Plan</p>
        <h1>{latest.targetRole} Learning Path</h1>
        <p className="muted">Generated from your latest analysis. Update it anytime by re-running Analyzer.</p>
      </header>

      <div className="timeline-grid">
        {latest.roadmap.map((step) => (
          <article key={step.window} className="timeline-card">
            <p className="timeline-window">{step.window}</p>
            <h3>{step.focus}</h3>
            <ul>
              {step.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
