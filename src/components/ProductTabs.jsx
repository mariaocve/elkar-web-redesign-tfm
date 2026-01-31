import { useMemo, useState, useEffect } from 'react'
import { Row, Col } from 'react-bootstrap'
import ProductCard from './ProductCard'

export default function ProductTabs({ tabs = [], cardProps = {} }) {
    const [active, setActive] = useState(tabs[0]?.key ?? 'tab')

    useEffect(() => {
        if (!tabs.length) return
        const exists = tabs.some((t) => t.key === active)
        if (!exists) setActive(tabs[0].key)
    }, [tabs, active])

    const activeItems = useMemo(() => {
        const found = tabs.find((t) => t.key === active)
        return found?.items ?? []
    }, [active, tabs])

    return (
        <section aria-label="Listas destacadas" className="mb-4">
            <div className="d-flex align-items-end justify-content-between gap-3 mb-3 flex-wrap">
                <h2 className="h3 mb-0">Selección</h2>

                <div className="tabs-elkar" role="tablist" aria-label="Listas de productos">
                    {tabs.map((t) => (
                        <button
                            key={t.key}
                            type="button"
                            role="tab"
                            aria-selected={active === t.key}
                            className={`tabs-elkar__tab ${active === t.key ? 'is-active' : ''}`}
                            onClick={() => setActive(t.key)}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
            </div>

            <Row className="g-3">
                {activeItems.map((p) => (
                    <Col key={p.id} xs={12} sm={6} lg={3}>
                        <ProductCard {...p} {...cardProps} badgeMode={cardProps.badgeMode ?? 'compact'} />
                    </Col>
                ))}
            </Row>

            {!activeItems.length ? (
                <div className="text-muted mt-3">No hay productos en esta selección.</div>
            ) : null}
        </section>
    )
}
