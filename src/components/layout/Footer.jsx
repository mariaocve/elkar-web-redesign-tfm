import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="border-top bg-light py-4 mt-auto">
            <Container className="container-brand">
                <div className="d-flex flex-column flex-md-row justify-content-between gap-3 small text-muted">
                    <div>
                        © 2025 — TFM · Rediseño Elkar
                        <div className="mt-1">Proyecto académico · Sin fines comerciales</div>
                    </div>

                    <div className="d-flex gap-3 flex-wrap">
                        <Link to="/" className="text-decoration-none text-muted">
                            Aviso legal
                        </Link>
                        <Link to="/" className="text-decoration-none text-muted">
                            Privacidad
                        </Link>
                        <Link to="/" className="text-decoration-none text-muted">
                            Cookies
                        </Link>
                        <Link to="/" className="text-decoration-none text-muted">
                            Contacto
                        </Link>
                    </div>
                </div>
            </Container>
        </footer>
    )
}
