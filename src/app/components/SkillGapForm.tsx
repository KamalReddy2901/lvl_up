import { useState } from 'react'
import { ROLE_TITLES } from '../data/roles'
import type { AnalyzerInput } from '../types/analyzer'

interface SkillGapFormProps {
  onSubmit: (value: AnalyzerInput) => Promise<void>
  isLoading: boolean
}

export function SkillGapForm({ onSubmit, isLoading }: SkillGapFormProps) {
  const [targetRole, setTargetRole] = useState(ROLE_TITLES[0])
  const [skillText, setSkillText] = useState('Python, SQL, API Design')
  const [experienceYears, setExperienceYears] = useState(1)
  const [goalMonths, setGoalMonths] = useState(3)
  const [context, setContext] = useState('I can spend around 8 hours per week and want interview readiness.')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const currentSkills = skillText
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean)

    await onSubmit({
      targetRole,
      currentSkills,
      experienceYears,
      goalMonths,
      context,
    })
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>Run Gap Analysis</h2>
      <p className="muted">Tell Lvl-up where you are now, and where you want to be.</p>

      <label className="field">
        <span>Target Role</span>
        <select value={targetRole} onChange={(event) => setTargetRole(event.target.value)}>
          {ROLE_TITLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Current Skills (comma-separated)</span>
        <textarea
          value={skillText}
          onChange={(event) => setSkillText(event.target.value)}
          rows={4}
          placeholder="Python, SQL, statistics, data storytelling"
        />
      </label>

      <div className="field-row">
        <label className="field">
          <span>Experience (years)</span>
          <input
            type="number"
            min={0}
            max={20}
            value={experienceYears}
            onChange={(event) => setExperienceYears(Number(event.target.value))}
          />
        </label>

        <label className="field">
          <span>Goal Timeline (months)</span>
          <input
            type="number"
            min={1}
            max={24}
            value={goalMonths}
            onChange={(event) => setGoalMonths(Number(event.target.value))}
          />
        </label>
      </div>

      <label className="field">
        <span>Context</span>
        <textarea
          value={context}
          onChange={(event) => setContext(event.target.value)}
          rows={3}
          placeholder="Weekly availability, current role, constraints"
        />
      </label>

      <button className="primary-btn" type="submit" disabled={isLoading}>
        {isLoading ? 'Analyzing...' : 'Analyze My Skill Gap'}
      </button>
    </form>
  )
}
