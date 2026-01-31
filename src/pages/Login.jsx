import { useMemo, useState } from 'react'
import { Button, Card, Container, Form } from 'react-bootstrap'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/auth/AuthContext'

export default function Login() {
    const auth = useAuth()
    const navigate = useNavigate()
    const [params] = useSearchParams()
    const next = useMemo(() => params.get('next') || '/perfil', [params])

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    async function onSubmit(e) {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            await auth.login({ email, password })
            navigate(next, { replace: true })
        } catch (err) {
            setError(err?.message || 'No se pudo iniciar sesión')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container className="py-5" style={{ maxWidth: 520 }}>
            <h1 className="h2 mb-3">Iniciar sesión</h1>

            <Card className="border-0 shadow-sm">
                <Card.Body className="p-4">
                    <Form onSubmit={onSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="email"
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Contraseña</Form.Label>
                            <Form.Control
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                            />
                        </Form.Group>

                        {error ? <div className="text-danger small mb-3">{error}</div> : null}

                        <Button type="submit" variant="primary" className="btn-cta w-100" disabled={loading}>
                            {loading ? 'Entrando…' : 'Entrar'}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    )
}
