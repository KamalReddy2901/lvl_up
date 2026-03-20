import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="panel empty-state">
      <h1>Page Not Found</h1>
      <p className="muted">This route does not exist in Lvl-up.</p>
      <Link to="/" className="primary-btn inline-btn">
        Back Home
      </Link>
    </section>
  )
}
