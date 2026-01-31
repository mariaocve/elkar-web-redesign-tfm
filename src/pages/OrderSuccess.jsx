import { Button, Card, Container } from 'react-bootstrap'
import { Link, useSearchParams } from 'react-router-dom'

export default function OrderSuccess() {
    const [params] = useSearchParams()
    const order = params.get('order') || '—'

    return (
        <Container className="py-4" style={{ maxWidth: 820 }}>
            <h1 className="h2 mb-3">Pedido confirmado</h1>

            <Card className="border-0 shadow-sm">
                <Card.Body className="p-4">
                    <div className="mb-2">
                        Gracias por tu compra. Tu pedido se ha registrado correctamente (demo).
                    </div>

                    <div className="text-muted mb-4">
                        Número de pedido: <strong>{order}</strong>
                    </div>

                    <div className="d-flex flex-wrap gap-2">
                        <Button as={Link} to="/" variant="primary" className="btn-cta">
                            Volver a inicio
                        </Button>
                        <Button as={Link} to="/catalogo" variant="outline-primary" className="btn-cta btn-cta--ghost">
                            Seguir comprando
                        </Button>
                        <Button as={Link} to="/perfil" variant="outline-primary" className="btn-cta btn-cta--ghost">
                            Ir a mi perfil
                        </Button>
                    </div>

                    <div className="text-muted small mt-3">
                        Demo TFM: no se realiza ningún pago real.
                    </div>
                </Card.Body>
            </Card>
        </Container>
    )
}
