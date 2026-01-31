import { Link } from 'react-router-dom'

export default function CategoryCard({ label, icon, to }) {
    return (
        <Link
            to={to}
            className="text-decoration-none d-flex align-items-center gap-3 p-3 rounded-3 category-card"
        >
      <span className="category-icon" aria-hidden="true">
        <i className={`bi ${icon}`} />
      </span>

            <div className="fw-500">{label}</div>
            <span className="ms-auto text-muted" aria-hidden="true">
        <i className="bi bi-chevron-right" />
      </span>
        </Link>
    )
}
