import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useCart } from '../context/cart/CartContext'

function formatEUR(n) {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n)
}

export default function Cart() {
    const cart = useCart()

    return (
        <Container className="py-4">
            <div className="d-flex align-items-end justify-content-between gap-3 flex-wrap mb-3">
                <div>
                    <h1 className="h2 mb-1">Mi cesta</h1>
                    <div className="text-muted">
                        {cart.count} {cart.count === 1 ? 'artículo' : 'artículos'}
                    </div>
                </div>

                <div className="d-flex gap-2">
                    <Button variant="outline-primary" className="btn-cta btn-cta--ghost" as={Link} to="/">
                        Seguir comprando
                    </Button>
                    <Button
                        variant="outline-primary"
                        className="btn-cta btn-cta--ghost"
                        onClick={cart.clear}
                        disabled={cart.items.length === 0}
                    >
                        Vaciar
                    </Button>
                </div>
            </div>

            {cart.items.length === 0 ? (
                <Card className="border-0 shadow-sm p-4">
                    <div className="mb-3">Tu cesta está vacía.</div>
                    <Button as={Link} to="/" variant="primary" className="btn-cta">
                        Ver productos
                    </Button>
                </Card>
            ) : (
                <Row className="g-3">
                    <Col lg={8}>
                        {cart.items.map((item) => (
                            <Card key={item.id} className="border-0 shadow-sm mb-3">
                                <Card.Body>
                                    <Row className="g-3 align-items-center">
                                        <Col xs={4} md={2}>
                                            <div className="ratio ratio-1x1 bg-light rounded overflow-hidden">
                                                <img
                                                    src={item.imagen}
                                                    alt={item.nombre}
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                    loading="lazy"
                                                />
                                            </div>
                                        </Col>

                                        <Col xs={8} md={5}>
                                            <div className="fw-semibold">{item.nombre}</div>
                                            <div className="text-muted small">{item.categoria}</div>
                                            <div className="mt-2">{formatEUR(item.precio)}</div>
                                        </Col>

                                        <Col md={3}>
                                            <div className="d-flex align-items-center gap-2">
                                                <Button
                                                    variant="outline-primary"
                                                    className="btn-cta btn-cta--ghost"
                                                    onClick={() => cart.dec(item.id)}
                                                >
                                                    -
                                                </Button>
                                                <Form.Control
                                                    type="number"
                                                    min={0}
                                                    value={item.qty}
                                                    onChange={(e) => cart.setQty(item.id, e.target.value)}
                                                    style={{ maxWidth: 90 }}
                                                />
                                                <Button
                                                    variant="outline-primary"
                                                    className="btn-cta btn-cta--ghost"
                                                    onClick={() => cart.inc(item.id)}
                                                >
                                                    +
                                                </Button>
                                            </div>
                                        </Col>

                                        <Col md={2} className="text-md-end">
                                            <div className="fw-semibold">{formatEUR(item.qty * item.precio)}</div>
                                            <Button
                                                variant="link"
                                                className="px-0 text-danger"
                                                onClick={() => cart.remove(item.id)}
                                            >
                                                Quitar
                                            </Button>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                        ))}
                    </Col>

                    <Col lg={4}>
                        <Card className="border-0 shadow-sm position-sticky" style={{ top: 16 }}>
                            <Card.Body>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Subtotal</span>
                                    <span className="fw-semibold">{formatEUR(cart.subtotal)}</span>
                                </div>

                                <div className="d-flex justify-content-between mb-3">
                                    <span className="text-muted">Envío</span>
                                    <span className="text-muted">Se calcula en checkout</span>
                                </div>

                                <Button variant="primary" className="btn-cta w-100" as={Link} to="/checkout">
                                    Finalizar compra
                                </Button>

                                <div className="text-muted small mt-3">
                                    Demo TFM: checkout simulado (sin pago real).
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            )}
        </Container>
    )
}
