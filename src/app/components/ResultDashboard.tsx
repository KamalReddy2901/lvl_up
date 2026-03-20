import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import type { SkillGapResult } from '../types/analyzer'

interface ResultDashboardProps {
  result: SkillGapResult
}

function buildRadarData(result: SkillGapResult) {
  const criticalPenalty = result.missingCritical.length * 12
  const importantPenalty = result.missingImportant.length * 7
  return [
    { metric: 'Core Skills', score: Math.max(20, 100 - criticalPenalty) },
    { metric: 'Execution', score: Math.max(20, result.fitScore - 10) },
    { metric: 'Interview', score: Math.max(15, result.fitScore - importantPenalty) },
    { metric: 'Portfolio', score: Math.max(20, result.fitScore - 8) },
    { metric: 'Readiness', score: result.fitScore },
  ]
}

export function ResultDashboard({ result }: ResultDashboardProps) {
  const radarData = buildRadarData(result)

  return (
    <section className="panel panel-result">
      <div className="result-header">
        <div>
          <h2>Role Readiness: {result.targetRole}</h2>
          <p className="muted">{result.summary}</p>
        </div>
        <div className="score-pill">
          <span>{result.fitScore}</span>
          <small>/100</small>
        </div>
      </div>

      <div className="result-grid">
        <div className="chart-wrap">
          <h3>Readiness Matrix</h3>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <Radar dataKey="score" stroke="#1a2d2f" fill="#1a2d2f" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div>
          <h3>Current Strengths</h3>
          <ul className="chip-list">
            {result.strengths.map((item) => (
              <li key={item} className="chip chip-positive">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="result-grid split">
        <div>
          <h3>Critical Gaps</h3>
          <ul className="item-list">
            {result.missingCritical.map((item) => (
              <li key={item.skill}>
                <p className="item-title">{item.skill}</p>
                <p className="muted">{item.whyItMatters}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Important Next Skills</h3>
          <ul className="item-list">
            {result.missingImportant.map((item) => (
              <li key={item.skill}>
                <p className="item-title">{item.skill}</p>
                <p className="muted">{item.whyItMatters}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h3>30-60-90 Roadmap</h3>
        <div className="timeline-grid">
          {result.roadmap.map((step) => (
            <article key={step.window} className="timeline-card">
              <p className="timeline-window">{step.window}</p>
              <p className="item-title">{step.focus}</p>
              <ul>
                {step.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
