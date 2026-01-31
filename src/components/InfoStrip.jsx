export default function InfoStrip({ items }) {
    return (
        <section className="info-strip mb-4" aria-label="Información destacada">
            <div className="info-strip__inner">
                {items.map((it) => (
                    <div key={it.title} className="info-strip__item">
                        <div className="info-strip__icon" aria-hidden="true">
                            <i className={`bi ${it.icon}`} />
                        </div>
                        <div className="info-strip__text">
                            <div className="info-strip__title">{it.title}</div>
                            <div className="info-strip__desc">{it.desc}</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
