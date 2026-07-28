import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="empty-page">
      <p className="eyebrow">404 · Signal lost</p>
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link className="button button-primary" to="/">Return home</Link>
    </section>
  )
}

export default NotFound
