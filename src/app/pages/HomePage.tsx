import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ROLE_BASELINES } from '../data/roles'

export function HomePage() {
  return (
    <section className="home-grid">
      <article className="hero-card">
        <p className="eyebrow">Hackathon-ready AI tool</p>
        <h1>Find Exactly What You Need To Learn Next</h1>
        <p>
          Lvl-up compares your current skills against real role expectations and gives you a precise,
          no-fluff learning plan.
        </p>
        <div className="cta-row">
          <Link className="primary-btn inline-btn" to="/analyzer">
            Start Analysis <ArrowRight size={16} />
          </Link>
          <Link className="ghost-btn" to="/library">
            Browse Role Library
          </Link>
        </div>
      </article>

      <article className="panel stat-card">
        <h2>What it gives you</h2>
        <ul className="check-list">
          <li>Skill fit score out of 100</li>
          <li>Critical and secondary gap buckets</li>
          <li>Actionable 30-60-90 day roadmap</li>
          <li>Project-first learning direction</li>
        </ul>
      </article>

      <article className="panel role-preview">
        <h2>Popular Target Roles</h2>
        <div className="chip-list">
          {ROLE_BASELINES.slice(0, 6).map((role) => (
            <span key={role.title} className="chip">
              {role.title}
            </span>
          ))}
        </div>
      </article>
    </section>
  )
}
