import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'
import ProductCard from '../components/ProductCard'
import InfoStrip from '../components/InfoStrip'
import ProductTabs from '../components/ProductTabs'
import { filterProducts } from '../data/productService'
import heroImage from '../assets/elkar-tienda.jpg'

const CATEGORIES = [
    { label: 'Libros', icon: 'bi-book', to: '/catalogo?cat=libro' },
    { label: 'Música', icon: 'bi-music-note-beamed', to: '/catalogo?cat=musica' },
    { label: 'Cine', icon: 'bi-film', to: '/catalogo?cat=cine' },
    { label: 'Papelería', icon: 'bi-pencil-square', to: '/catalogo?cat=papeleria' },
]

const INFO = [
    { icon: 'bi-truck', title: 'Envío y recogida', desc: 'Opciones cómodas para tu día a día.' },
    { icon: 'bi-shield-check', title: 'Compra segura', desc: 'Pago protegido y soporte claro.' },
    { icon: 'bi-stars', title: 'Recomendaciones', desc: 'Descubre novedades y selecciones.' },
]

function pickMixed(items, n = 4) {
    const order = ['libro', 'musica', 'cine', 'papeleria']
    const used = new Set()
    const out = []

    for (const t of order) {
        const found = items.find((p) => p.type === t && !used.has(p.id))
        if (found) {
            out.push(found)
            used.add(found.id)
            if (out.length >= n) return out
        }
    }

    for (const p of items) {
        if (!used.has(p.id)) {
            out.push(p)
            used.add(p.id)
            if (out.length >= n) break
        }
    }

    return out.slice(0, n)
}

function uniqueById(items) {
    const seen = new Set()
    const out = []
    for (const p of items) {
        if (!p?.id) continue
        if (seen.has(p.id)) continue
        seen.add(p.id)
        out.push(p)
    }
    return out
}

const tabNew = pickMixed(filterProducts({ flags: 'new' }), 4)

const tabBest = pickMixed(filterProducts({ flags: 'best' }), 4)

const tabRec = pickMixed(
    filterProducts({ flags: 'rec' }).filter((p) => !p.isBestSeller),
    4
)

const featuredPool = uniqueById([
    ...filterProducts({ flags: 'rec' }),
    ...filterProducts({ flags: 'best' }),
    ...filterProducts({}),
])

const FEATURED = pickMixed(featuredPool, 4)

const TABS = [
    { key: 'new', label: 'Novedades', items: tabNew },
    { key: 'best', label: 'Más vendidos', items: tabBest },
    { key: 'rec', label: 'Recomendados', items: tabRec },
]

export default function Home() {
    return (
        <Container className="container-brand py-4">
            <InfoStrip items={INFO} />

            <section className="hero p-4 p-md-5 mb-4">
                <Row className="align-items-center g-5">
                <Col md={7}>
                        <h1 className="h2 mb-3">Cultura, identidad y cercanía</h1>
                        <p className="mb-4">
                            Elkar es un espacio de referencia para la cultura en euskera y en castellano,
                            donde conviven libros, música, cine y papelería en un entorno cercano y
                            accesible. Este rediseño propone una experiencia más clara y ordenada,
                            pensada para facilitar el descubrimiento, la compra y el acceso a contenidos
                            culturales desde cualquier dispositivo.
                        </p>

                        <div className="d-flex flex-wrap gap-2">
                            <Link to="/catalogo" className="btn-primary-elkar text-decoration-none">
                                Ver catálogo
                            </Link>
                            <Link to="/catalogo?cat=libro" className="btn-secondary-elkar text-decoration-none">
                                Explorar libros
                            </Link>
                        </div>
                    </Col>

                    <Col md={5}>
                        <div
                            className="rounded-4 overflow-hidden"
                            style={{
                                height: 300,
                                border: '1px solid var(--neutral-light)',
                            }}
                        >
                            <img
                                src={heroImage}
                                alt="Tienda Elkar"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                }}
                                loading="lazy"
                            />
                        </div>
                    </Col>
                </Row>
            </section>

            <section className="mb-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                    <h2 className="h3 mb-0">Categorías</h2>
                    <Link to="/catalogo" className="text-decoration-none">
                        Ver todo <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                </div>

                <Row className="g-3">
                    {CATEGORIES.map((c) => (
                        <Col key={c.label} xs={12} md={6}>
                            <CategoryCard {...c} />
                        </Col>
                    ))}
                </Row>
            </section>

            <ProductTabs tabs={TABS} cardProps={{ showBadges: false, badgeMode: 'compact' }} />

            <section>
                <div className="d-flex align-items-center justify-content-between mb-3">
                    <h2 className="h3 mb-0">Destacados</h2>
                    <Link to="/catalogo" className="text-decoration-none">
                        Ver más <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                </div>

                <Row className="g-3">
                    {FEATURED.map((p) => (
                        <Col key={p.id} xs={12} sm={6} lg={3}>
                            <ProductCard {...p} showBadges={false} badgeMode="compact" />
                        </Col>
                    ))}
                </Row>
            </section>
        </Container>
    )
}
