import { Button, Card, Container, Form, Row, Col } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useCart } from '../context/cart/CartContext'

function formatEUR(n) {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n)
}

export default function Checkout() {
    const cart = useCart()
    const navigate = useNavigate()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [address, setAddress] = useState('')
    const [notes, setNotes] = useState('')
    const [method, setMethod] = useState('domicilio')
    const [loading, setLoading] = useState(false)

    const subtotal = useMemo(() => cart.subtotal ?? 0, [cart.subtotal])
    const shipping = useMemo(() => {
        if (cart.items.length === 0) return 0
        return method === 'tienda' ? 0 : 3.95
    }, [cart.items.length, method])

    const total = useMemo(() => subtotal + shipping, [subtotal, shipping])

    async function onConfirm(e) {
        e.preventDefault()
        if (cart.items.length === 0) return

        setLoading(true)
        try {
            // Simulación
            const orderId = `ELK-${Date.now().toString().slice(-6)}`
            cart.clear()
            navigate(`/pedido-confirmado?order=${encodeURIComponent(orderId)}`, { replace: true })
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container className="py-4" style={{ maxWidth: 980 }}>
            <div className="d-flex align-items-end justify-content-between gap-3 flex-wrap mb-3">
                <div>
                    <h1 className="h2 mb-1">Checkout</h1>
                    <div className="text-muted">Finaliza tu compra (demo)</div>
                </div>

                <Button as={Link} to="/carrito" variant="outline-primary" className="btn-cta btn-cta--ghost">
                    Volver a la cesta
                </Button>
            </div>

            {cart.items.length === 0 ? (
                <Card className="border-0 shadow-sm p-4">
                    <div className="mb-3">No hay artículos en la cesta.</div>
                    <Button as={Link} to="/" variant="primary" className="btn-cta">
                        Volver a la tienda
                    </Button>
                </Card>
            ) : (
                <Row className="g-3">
                    <Col lg={7}>
                        <Card className="border-0 shadow-sm">
                            <Card.Body className="p-4">
                                <h2 className="h4 mb-3">Datos de envío</h2>

                                <Form onSubmit={onConfirm}>
                                    <Row className="g-3">
                                        <Col md={6}>
                                            <Form.Label className="small text-muted">Nombre</Form.Label>
                                            <Form.Control
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="Nombre y apellidos"
                                                required
                                            />
                                        </Col>

                                        <Col md={6}>
                                            <Form.Label className="small text-muted">Email</Form.Label>
                                            <Form.Control
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="email@ejemplo.com"
                                                required
                                            />
                                        </Col>

                                        <Col xs={12}>
                                            <Form.Label className="small text-muted">Método</Form.Label>
                                            <div className="d-flex flex-wrap gap-2">
                                                <Button
                                                    type="button"
                                                    variant="outline-primary"
                                                    className={`btn-cta btn-cta--ghost ${method === 'domicilio' ? '' : ''}`}
                                                    onClick={() => setMethod('domicilio')}
                                                    aria-pressed={method === 'domicilio'}
                                                >
                                                    Envío a domicilio
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="outline-primary"
                                                    className="btn-cta btn-cta--ghost"
                                                    onClick={() => setMethod('tienda')}
                                                    aria-pressed={method === 'tienda'}
                                                >
                                                    Recogida en tienda
                                                </Button>
                                            </div>
                                            <div className="text-muted small mt-2">
                                                {method === 'tienda' ? 'Recogida gratuita.' : 'Envío estándar: 3,95 €.'}
                                            </div>
                                        </Col>

                                        <Col xs={12}>
                                            <Form.Label className="small text-muted">Dirección</Form.Label>
                                            <Form.Control
                                                value={address}
                                                onChange={(e) => setAddress(e.target.value)}
                                                placeholder={method === 'tienda' ? 'Seleccionar tienda (demo)' : 'Calle, número, ciudad'}
                                                required
                                            />
                                        </Col>

                                        <Col xs={12}>
                                            <Form.Label className="small text-muted">Notas (opcional)</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={3}
                                                value={notes}
                                                onChange={(e) => setNotes(e.target.value)}
                                                placeholder="Indicaciones para la entrega…"
                                            />
                                        </Col>

                                        <Col xs={12}>
                                            <Button type="submit" variant="primary" className="btn-cta w-100" disabled={loading}>
                                                {loading ? 'Confirmando…' : 'Confirmar pedido'}
                                            </Button>
                                            <div className="text-muted small mt-2">
                                                Demo TFM: no se realiza ningún pago real.
                                            </div>
                                        </Col>
                                    </Row>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col lg={5}>
                        <Card className="border-0 shadow-sm position-sticky" style={{ top: 16 }}>
                            <Card.Body className="p-4">
                                <h2 className="h4 mb-3">Resumen</h2>

                                <div className="d-flex flex-column gap-2 mb-3">
                                    {cart.items.map((i) => (
                                        <div key={i.id} className="d-flex justify-content-between gap-3">
                                            <div className="text-muted">
                                                {i.qty}× {i.nombre}
                                            </div>
                                            <div className="fw-semibold">{formatEUR(i.qty * i.precio)}</div>
                                        </div>
                                    ))}
                                </div>

                                <hr />

                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Subtotal</span>
                                    <span className="fw-semibold">{formatEUR(subtotal)}</span>
                                </div>

                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Envío</span>
                                    <span className="fw-semibold">{formatEUR(shipping)}</span>
                                </div>

                                <div className="d-flex justify-content-between mt-3">
                                    <span className="fw-semibold">Total</span>
                                    <span className="fw-semibold">{formatEUR(total)}</span>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            )}
        </Container>
    )
}
