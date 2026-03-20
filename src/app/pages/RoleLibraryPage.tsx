import { ROLE_BASELINES } from '../data/roles'
import { RoleCard } from '../components/RoleCard'

export function RoleLibraryPage() {
  return (
    <section className="page-stack">
      <header>
        <p className="eyebrow">Role Benchmarks</p>
        <h1>Industry Skill Library</h1>
        <p className="muted">Use this as your pre-analysis map before choosing a target role.</p>
      </header>
      <div className="library-grid">
        {ROLE_BASELINES.map((role) => (
          <RoleCard key={role.title} role={role} />
        ))}
      </div>
    </section>
  )
}
