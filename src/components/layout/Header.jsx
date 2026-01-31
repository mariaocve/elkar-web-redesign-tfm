import { Container, Form, InputGroup } from 'react-bootstrap'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useMemo, useState } from 'react'
import logoElkar from '../../assets/elkar-logo.png'
import { useCart } from '../../context/cart/CartContext'
import { useAuth } from '../../context/auth/AuthContext'

export default function Header() {
    const navigate = useNavigate()
    const [query, setQuery] = useState('')

    const cart = useCart()
    const auth = useAuth()

    const cartCount = cart?.count ?? 0
    const isAuthed = auth?.isAuthed

    const accountHref = useMemo(() => (isAuthed ? '/perfil' : '/login'), [isAuthed])
    const accountLabel = useMemo(() => {
        if (!isAuthed) return 'Perfil'
        const name = auth?.user?.name
        return name ? `Hola, ${name}` : 'Perfil'
    }, [isAuthed, auth?.user])

    function onSubmit(e) {
        e.preventDefault()
        const q = query.trim()
        if (!q) return
        navigate(`/catalogo?search=${encodeURIComponent(q)}`)
    }

    return (
        <header>
            {/* TOP BAR */}
            <div className="header-topbar">
                <Container className="container-brand d-flex justify-content-end align-items-center gap-3 py-2">
                    <button
                        type="button"
                        className="btn btn-sm p-0 border-0 bg-transparent text-muted"
                        aria-label="Cambiar idioma"
                    >
                        ES
                    </button>

                    <span className="text-muted">·</span>

                    <Link to="/" className="text-decoration-none">
                        Ayuda
                    </Link>

                    <span className="text-muted">·</span>

                    <Link to="/" className="text-decoration-none">
                        Tiendas
                    </Link>
                </Container>
            </div>

            {/* MAIN HEADER */}
            <div className="header-main">
                <Container className="container-brand header-main-grid py-3">
                    {/* LOGO */}
                    <Link to="/" className="text-decoration-none d-flex align-items-center header-logo-wrap">
                        <img src={logoElkar} alt="Elkar" className="header-logo-img" />
                    </Link>

                    {/* SEARCH */}
                    <Form className="search-elkar header-search" role="search" onSubmit={onSubmit}>
                        <InputGroup>
                            <Form.Control
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Buscar por título, autor o ISBN"
                                aria-label="Buscar por título, autor o ISBN"
                            />
                            <button className="input-group-text" type="submit" aria-label="Buscar">
                                <i className="bi bi-search" />
                            </button>
                        </InputGroup>
                    </Form>

                    {/* ACTIONS */}
                    <div className="header-actions d-flex align-items-center gap-3 justify-content-end">
                        <Link
                            to={accountHref}
                            className="text-decoration-none d-inline-flex align-items-center gap-2"
                            aria-label="Perfil"
                        >
                            <i className="bi bi-person fs-5" />
                            <span className="d-none d-lg-inline">{accountLabel}</span>
                        </Link>

                        <Link
                            to="/carrito"
                            className="text-decoration-none position-relative d-inline-flex align-items-center gap-2"
                            aria-label="Carrito"
                        >
                            <i className="bi bi-bag fs-5" />
                            {cartCount > 0 ? <span className="badge-cart">{cartCount}</span> : null}
                            <span className="d-none d-lg-inline">Carrito</span>
                        </Link>
                    </div>
                </Container>

                {/* NAV: TIPOLÓGIAS */}
                <div className="border-top">
                    <Container className="container-brand py-2 header-nav d-flex gap-3 flex-wrap">
                        <NavLink to="/catalogo?cat=libro" className="text-decoration-none">
                            Libros
                        </NavLink>
                        <NavLink to="/catalogo?cat=musica" className="text-decoration-none">
                            Música
                        </NavLink>
                        <NavLink to="/catalogo?cat=cine" className="text-decoration-none">
                            Cine
                        </NavLink>
                        <NavLink to="/catalogo?cat=papeleria" className="text-decoration-none">
                            Papelería
                        </NavLink>
                    </Container>
                </div>
            </div>
        </header>
    )
}
