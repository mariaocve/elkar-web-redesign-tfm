import { Container, Row, Col, Form } from 'react-bootstrap'
import { useSearchParams, Link } from 'react-router-dom'
import { filterProducts } from '../data/productService'
import ProductCard from '../components/ProductCard'

const TYPE_LABEL = {
    libro: 'Libros',
    musica: 'Música',
    cine: 'Cine',
    papeleria: 'Papelería',
}

const SUBCATS = {
    libro: [
        { value: '', label: 'Todas' },
        { value: 'narrativa', label: 'Narrativa' },
        { value: 'fantasia', label: 'Fantasía' },
        { value: 'ciencia-ficcion', label: 'Ciencia ficción' },
        { value: 'distopia', label: 'Distopía' },
        { value: 'misterio', label: 'Misterio / Thriller' },
        { value: 'novela-historica', label: 'Novela histórica' },
        { value: 'clasicos', label: 'Clásicos' },
        { value: 'juvenil', label: 'Juvenil' },
        { value: 'ensayo', label: 'Ensayo' },
        { value: 'divulgacion', label: 'Divulgación' },
        { value: 'autoayuda', label: 'Autoayuda' },
        { value: 'terror', label: 'Terror' },
        { value: 'vasca', label: 'Literatura vasca' },
    ],
    musica: [
        { value: '', label: 'Todas' },
        { value: 'pop', label: 'Pop' },
        { value: 'indie', label: 'Indie' },
        { value: 'cantautor', label: 'Cantautor' },
        { value: 'world', label: 'World / Latin' },
        { value: 'vasca', label: 'Música vasca' },
    ],
    cine: [
        { value: '', label: 'Todas' },
        { value: 'drama', label: 'Drama' },
        { value: 'comedia', label: 'Comedia' },
        { value: 'thriller', label: 'Thriller' },
        { value: 'fantasia', label: 'Fantasía' },
        { value: 'romantica', label: 'Romántica' },
        { value: 'clasicos', label: 'Clásicos' },
    ],
    papeleria: [
        { value: '', label: 'Todas' },
        { value: 'cuadernos', label: 'Cuadernos' },
        { value: 'escritura', label: 'Escritura' },
        { value: 'organizacion', label: 'Organización' },
        { value: 'archivo', label: 'Archivo' },
        { value: 'manualidades', label: 'Manualidades' },
        { value: 'dibujo', label: 'Dibujo' },
        { value: 'papel', label: 'Papel' },
        { value: 'agendas', label: 'Agendas' },
        { value: 'estuches', label: 'Estuches' },
        { value: 'mochilas', label: 'Mochilas' },
        { value: 'tecnologia', label: 'Tecnología' },
    ],
}

export default function Catalog() {
    const [params, setParams] = useSearchParams()
    const search = params.get('search') || ''
    const cat = params.get('cat') || ''
    const subcat = params.get('subcat') || ''

    const products = filterProducts({ search, cat, subcat })
    const title = cat ? TYPE_LABEL[cat] || 'Catálogo' : 'Catálogo'
    const subcatOptions = cat ? SUBCATS[cat] || [{ value: '', label: 'Todas' }] : null

    function setParam(key, value) {
        const next = new URLSearchParams(params)
        const v = (value ?? '').toString()

        if (v) next.set(key, v)
        else next.delete(key)

        if (key === 'cat') next.delete('subcat')

        setParams(next)
    }

    const clearHref = cat ? `/catalogo?cat=${cat}` : '/catalogo'

    return (
        <Container className="container-brand py-4">
            <div className="d-flex align-items-start justify-content-between gap-3 flex-wrap mb-3">
                <div>
                    <h1 className="h3 mb-1">{title}</h1>
                    <div className="text-muted small">
                        {products.length} resultado{products.length === 1 ? '' : 's'}
                        {cat ? (
                            <>
                                {' '}
                                · <span className="text-uppercase">{cat}</span>
                            </>
                        ) : null}
                        {subcat ? (
                            <>
                                {' '}
                                · <span className="text-uppercase">{subcat}</span>
                            </>
                        ) : null}
                        {search ? <> · “{search}”</> : null}
                    </div>
                </div>

                <Link to={clearHref} className="text-decoration-none small">
                    Limpiar filtros
                </Link>
            </div>

            <Row className="g-3 mb-3">
                <Col xs={12} md={6}>
                    <Form.Label className="small text-muted">Buscar</Form.Label>
                    <Form.Control
                        value={search}
                        onChange={(e) => setParam('search', e.target.value)}
                        placeholder="Título, autor, tags…"
                    />
                </Col>

                {subcatOptions ? (
                    <Col xs={12} md={6}>
                        <Form.Label className="small text-muted">Subcategoría</Form.Label>
                        <Form.Select value={subcat} onChange={(e) => setParam('subcat', e.target.value)}>
                            {subcatOptions.map((o) => (
                                <option key={o.value || 'all'} value={o.value}>
                                    {o.label}
                                </option>
                            ))}
                        </Form.Select>
                    </Col>
                ) : (
                    <Col xs={12} md={6}>
                        <Form.Label className="small text-muted">Tipología</Form.Label>
                        <Form.Select value={cat} onChange={(e) => setParam('cat', e.target.value)}>
                            <option value="">Todas</option>
                            <option value="libro">Libros</option>
                            <option value="musica">Música</option>
                            <option value="cine">Cine</option>
                            <option value="papeleria">Papelería</option>
                        </Form.Select>
                    </Col>
                )}
            </Row>

            <Row className="g-3">
                {products.map((p) => (
                    <Col key={p.id} xs={12} sm={6} lg={3}>
                        <ProductCard {...p} badgeMode="compact" />
                    </Col>
                ))}
            </Row>

            {products.length === 0 ? <div className="text-muted mt-4">No hay resultados con esos filtros.</div> : null}
        </Container>
    )
}
