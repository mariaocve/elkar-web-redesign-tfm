import { Card, Badge, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useCart } from '../context/cart/CartContext'

const FALLBACK_IMG = 'https://placehold.co/600x900?text=Sin+portada'

const TYPE_LABEL = {
    libro: 'Libro',
    musica: 'Música',
    cine: 'Cine',
    papeleria: 'Papelería',
}

function getPrimaryFlag({ isNew, isBestSeller, isRecommended }) {
    if (isNew) return { key: 'new', label: 'Novedad' }
    if (isBestSeller) return { key: 'best', label: 'Más vendido' }
    if (isRecommended) return { key: 'rec', label: 'Recomendado' }
    return null
}

export default function ProductCard({
                                        id,
                                        title,
                                        author,
                                        price,
                                        imageUrl,
                                        type,
                                        isNew,
                                        isBestSeller,
                                        isRecommended,

                                        showBadges = true,
                                        badgeMode = 'full',
                                    }) {
    const cart = useCart()

    const safeTitle = title || 'Sin título'
    const safeAuthor = author || '—'

    const rawPrice = Number(price)
    const priceNumber = Number.isFinite(rawPrice) ? rawPrice : 0

    const priceText = new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR',
    }).format(priceNumber)

    const typeLabel = TYPE_LABEL[type] || 'Producto'
    const primary = getPrimaryFlag({ isNew, isBestSeller, isRecommended })

    const productForCart = {
        id,
        nombre: safeTitle,
        precio: priceNumber,
        imagen: imageUrl || FALLBACK_IMG,
        categoria: typeLabel,
    }

    const canAdd = id !== undefined && id !== null

    return (
        <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-3 d-flex flex-column">
                {showBadges ? (
                    <div className="d-flex align-items-center justify-content-between mb-2 gap-2">
                        <Badge bg="light" text="dark" style={{ border: '1px solid var(--neutral-light)' }}>
                            {typeLabel}
                        </Badge>

                        {badgeMode === 'full' ? (
                            <div className="d-flex align-items-center gap-2">
                                {isNew ? (
                                    <span className="small text-muted" style={{ whiteSpace: 'nowrap' }}>
                                        Novedad
                                    </span>
                                ) : null}
                                {isBestSeller ? (
                                    <span className="small text-muted" style={{ whiteSpace: 'nowrap' }}>
                                        Más vendido
                                    </span>
                                ) : null}
                                {isRecommended ? (
                                    <span className="small text-muted" style={{ whiteSpace: 'nowrap' }}>
                                        Recomendado
                                    </span>
                                ) : null}
                            </div>
                        ) : primary ? (
                            <Badge
                                bg="light"
                                text="dark"
                                style={{
                                    border: '1px solid var(--neutral-light)',
                                    maxWidth: 140,
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                }}
                                title={primary.label}
                            >
                                {primary.label}
                            </Badge>
                        ) : (
                            <span className="small text-muted"> </span>
                        )}
                    </div>
                ) : null}

                <div
                    className="mb-3"
                    style={{
                        height: 180,
                        background: 'var(--bg-light)',
                        border: '1px solid var(--neutral-light)',
                        borderRadius: 12,
                        overflow: 'hidden',
                    }}
                >
                    <img
                        src={imageUrl || FALLBACK_IMG}
                        alt={`Imagen de ${safeTitle}`}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMG
                        }}
                    />
                </div>

                <Card.Title className="fs-6 mb-1">{safeTitle}</Card.Title>
                <div className="text-muted small mb-2">{safeAuthor}</div>

                <div className="mt-auto d-flex align-items-center justify-content-between">
                    <strong>{priceText}</strong>

                    <div className="btn-cta-group">
                        <Button
                            type="button"
                            size="sm"
                            variant="primary"
                            className="btn-cta btn-cta--ghost"
                            onClick={() => cart.addItem(productForCart)}
                            disabled={!canAdd}
                        >
                            Añadir
                        </Button>

                        <Button
                            as={Link}
                            to={`/producto/${id}`}
                            variant="primary"
                            className="btn-cta"
                            size="sm"
                            disabled={!canAdd}
                        >
                            Ver
                        </Button>
                    </div>
                </div>
            </Card.Body>
        </Card>
    )
}
