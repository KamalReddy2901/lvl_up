import type { RoleBaseline } from '../data/roles'

interface RoleCardProps {
  role: RoleBaseline
}

export function RoleCard({ role }: RoleCardProps) {
  return (
    <article className="role-card">
      <p className="role-category">{role.category}</p>
      <h3>{role.title}</h3>
      <p className="muted">Must-have stack</p>
      <ul>
        {role.mustHave.slice(0, 5).map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  )
}
