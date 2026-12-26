
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="error-code">404</span>

      <h1>Page not found</h1>

      <p>
        The page or task space you are looking for
        does not exist.
      </p>

      <Link className="primary-link" to="/">
        Back to Overview
      </Link>
    </section>
  )
}

export default NotFoundPage
