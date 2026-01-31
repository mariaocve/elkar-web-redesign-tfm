import { Button, Card, Container } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/auth/AuthContext'

export default function Profile() {
    const auth = useAuth()
    const navigate = useNavigate()

    function handleLogout() {
        auth.logout()
        navigate('/', { replace: true })
    }

    return (
        <Container className="py-4" style={{ maxWidth: 860 }}>
            <div className="d-flex align-items-end justify-content-between gap-3 flex-wrap mb-3">
                <div>
                    <h1 className="h2 mb-1">Mi perfil</h1>
                    <div className="text-muted">Zona privada (demo TFM)</div>
                </div>

                <Button variant="outline-primary" className="btn-cta btn-cta--ghost" onClick={handleLogout}>
                    Cerrar sesión
                </Button>
            </div>

            <Card className="border-0 shadow-sm mb-3">
                <Card.Body className="p-4">
                    <div className="fw-semibold mb-2">Datos</div>
                    <div className="text-muted">Nombre: {auth.user?.name}</div>
                    <div className="text-muted">Email: {auth.user?.email}</div>
                </Card.Body>
            </Card>

            <Card className="border-0 shadow-sm">
                <Card.Body className="p-4">
                    <div className="fw-semibold mb-2">Pedidos</div>
                    <div className="text-muted">(Placeholder) Aquí podrías listar pedidos simulados.</div>
                </Card.Body>
            </Card>
        </Container>
    )
}
