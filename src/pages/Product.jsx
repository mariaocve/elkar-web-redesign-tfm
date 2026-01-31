import { Container, Row, Col, Badge } from 'react-bootstrap'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { getById, filterProducts } from '../data/productService'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/cart/CartContext'

const FALLBACK_IMG = 'https://placehold.co/900x1200?text=Sin+portada'

export default function Product() {
    const { id } = useParams()
    const navigate = useNavigate()
    const cart = useCart()

    const product = getById(id)

    if (!product) {
        return (
            <Container className="container-brand py-4">
                <h1 className="h3 mb-2">Producto no encontrado</h1>
                <p className="text-muted">
                    No existe un producto con el ID <strong>{id}</strong>.
                </p>
                <Link to="/catalogo" className="text-decoration-none">
                    Volver al catálogo
                </Link>
            </Container>
        )
    }

    const priceText = new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR',
    }).format(Number(product.price || 0))

    const TYPE_LABEL = {
        libro: 'Libros',
        musica: 'Música',
        cine: 'Cine',
        papeleria: 'Papelería',
    }

    const typeLabel = TYPE_LABEL[product.type] || 'Catálogo'

    const related = filterProducts({ cat: product.type })
        .filter((p) => p.id !== product.id)
        .slice(0, 4)

    const isSynopsis = product.type === 'libro' || product.type === 'cine'
    const longText = isSynopsis ? product.synopsis : product.description
    const longTextTitle = isSynopsis ? 'Sinopsis' : 'Descripción'

    const productForCart = {
        id: product.id,
        nombre: product.title || 'Sin título',
        precio: Number(product.price || 0),
        imagen: product.imageUrl || FALLBACK_IMG,
        categoria: typeLabel,
    }

    function handleAddToCart() {
        cart.addItem(productForCart)
    }

    function handleGoToCart() {
        navigate('/carrito')
    }

    return (
        <Container className="container-brand py-4">
            {/* Breadcrumb */}
            <nav className="small text-muted mb-3" aria-label="breadcrumb">
                <Link to="/" className="text-decoration-none text-muted">
                    Inicio
                </Link>
                <span className="mx-2">/</span>
                <Link to={`/catalogo?cat=${product.type}`} className="text-decoration-none text-muted">
                    {typeLabel}
                </Link>
                <span className="mx-2">/</span>
                <span aria-current="page">{product.title}</span>
            </nav>

            <Row className="g-4">
                {/* Imagen */}
                <Col md={5}>
                    <div
                        className="rounded-4"
                        style={{
                            border: '1px solid var(--neutral-light)',
                            overflow: 'hidden',
                            background: 'var(--bg-light)',
                        }}
                    >
                        <img
                            src={product.imageUrl || FALLBACK_IMG}
                            alt={`Imagen de ${product.title}`}
                            style={{ width: '100%', height: 520, objectFit: 'cover', display: 'block' }}
                            loading="lazy"
                            onError={(e) => {
                                e.currentTarget.src = FALLBACK_IMG
                            }}
                        />
                    </div>

                    {product.imageAttribution ? (
                        <div className="small text-muted mt-2">Imagen: {product.imageAttribution}</div>
                    ) : null}
                </Col>

                {/* Info */}
                <Col md={7}>
                    <div className="d-flex flex-wrap gap-2 mb-2">
                        {product.isNew ? (
                            <Badge bg="light" text="dark" style={{ border: '1px solid var(--neutral-light)' }}>
                                Novedad
                            </Badge>
                        ) : null}
                        {product.isBestSeller ? (
                            <Badge bg="light" text="dark" style={{ border: '1px solid var(--neutral-light)' }}>
                                Más vendido
                            </Badge>
                        ) : null}
                        {product.isRecommended ? (
                            <Badge bg="light" text="dark" style={{ border: '1px solid var(--neutral-light)' }}>
                                Recomendado
                            </Badge>
                        ) : null}
                    </div>

                    <h1 className="h2 mb-1">{product.title}</h1>
                    <div className="text-muted mb-3">{product.author}</div>

                    <div className="d-flex align-items-center gap-3 mb-3">
                        <div className="fs-3 fw-bold" style={{ color: 'var(--color-primary)' }}>
                            {priceText}
                        </div>
                        <div className="text-muted small">
                            IVA incl. ·{' '}
                            {product.language && product.language !== '—'
                                ? `Idioma: ${product.language}`
                                : 'Edición estándar'}
                        </div>
                    </div>

                    <div className="d-flex flex-wrap gap-2 mb-4">
                        <button type="button" className="btn-primary-elkar" onClick={handleAddToCart}>
                            Añadir al carrito
                        </button>

                        <button type="button" className="btn-secondary-elkar" onClick={handleGoToCart}>
                            Ir al carrito
                        </button>
                    </div>

                    {/* Tags */}
                    {product.tags?.length ? (
                        <div className="mb-4">
                            <div className="small text-muted mb-2">Etiquetas</div>
                            <div className="d-flex flex-wrap gap-2">
                                {product.tags.map((t) => (
                                    <Link
                                        key={t}
                                        to={`/catalogo?search=${encodeURIComponent(t)}`}
                                        className="text-decoration-none"
                                        style={{
                                            display: 'inline-flex',
                                            padding: '6px 10px',
                                            borderRadius: 999,
                                            border: '1px solid var(--neutral-light)',
                                            background: 'var(--bg-white)',
                                            color: 'var(--neutral-dark)',
                                            fontSize: 14,
                                        }}
                                    >
                                        {t}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    {/* Sinopsis / Descripción */}
                    <section
                        className="p-3 rounded-4 mb-3"
                        style={{ background: 'var(--bg-white)', border: '1px solid var(--neutral-light)' }}
                        aria-label={longTextTitle}
                    >
                        <h2 className="h4 mb-2">{longTextTitle}</h2>
                        <p className="mb-0 text-muted">{longText || 'Sin información adicional.'}</p>
                    </section>

                    {/* Detalles */}
                    <section
                        className="p-3 rounded-4"
                        style={{ background: 'var(--bg-white)', border: '1px solid var(--neutral-light)' }}
                        aria-label="Detalles del producto"
                    >
                        <Row className="g-2 small">
                            <Col xs={6} className="text-muted">
                                Tipología
                            </Col>
                            <Col xs={6} style={{ fontWeight: 500 }}>
                                {typeLabel}
                            </Col>

                            <Col xs={6} className="text-muted">
                                Subcategoría
                            </Col>
                            <Col xs={6} style={{ fontWeight: 500 }}>
                                {product.subcat || '—'}
                            </Col>

                            {product.format ? (
                                <>
                                    <Col xs={6} className="text-muted">
                                        Formato
                                    </Col>
                                    <Col xs={6} style={{ fontWeight: 500 }}>
                                        {product.format}
                                    </Col>
                                </>
                            ) : null}

                            {product.publisher ? (
                                <>
                                    <Col xs={6} className="text-muted">
                                        Editorial / sello
                                    </Col>
                                    <Col xs={6} style={{ fontWeight: 500 }}>
                                        {product.publisher}
                                    </Col>
                                </>
                            ) : null}

                            {product.pages ? (
                                <>
                                    <Col xs={6} className="text-muted">
                                        Páginas
                                    </Col>
                                    <Col xs={6} style={{ fontWeight: 500 }}>
                                        {product.pages}
                                    </Col>
                                </>
                            ) : null}

                            {product.durationMin ? (
                                <>
                                    <Col xs={6} className="text-muted">
                                        Duración
                                    </Col>
                                    <Col xs={6} style={{ fontWeight: 500 }}>
                                        {product.durationMin} min
                                    </Col>
                                </>
                            ) : null}

                            {product.isbn ? (
                                <>
                                    <Col xs={6} className="text-muted">
                                        ISBN
                                    </Col>
                                    <Col xs={6} style={{ fontWeight: 500 }}>
                                        {product.isbn}
                                    </Col>
                                </>
                            ) : null}

                            <Col xs={6} className="text-muted">
                                Referencia
                            </Col>
                            <Col xs={6} style={{ fontWeight: 500 }}>
                                #{product.id}
                            </Col>
                        </Row>
                    </section>
                </Col>
            </Row>

            {/* Relacionados */}
            {related.length ? (
                <section className="mt-5" aria-label="Productos relacionados">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                        <h2 className="h3 mb-0">Relacionados</h2>
                        <Link to={`/catalogo?cat=${product.type}`} className="text-decoration-none">
                            Ver más <i className="bi bi-arrow-right" aria-hidden="true" />
                        </Link>
                    </div>

                    <Row className="g-3">
                        {related.map((p) => (
                            <Col key={p.id} xs={12} sm={6} lg={3}>
                                <ProductCard {...p} />
                            </Col>
                        ))}
                    </Row>
                </section>
            ) : null}
        </Container>
    )
}
