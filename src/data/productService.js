import { PRODUCTS } from './products'

export function getById(id) {
    const num = Number(id)
    return PRODUCTS.find((p) => p.id === num) || null
}

export function filterProducts({ search = '', cat = '', subcat = '', flags = '' } = {}) {
    const q = (search || '').trim().toLowerCase()
    const category = (cat || '').trim().toLowerCase()
    const sub = (subcat || '').trim().toLowerCase()

    let list = [...PRODUCTS]

    if (category) list = list.filter((p) => (p.type || '').toLowerCase() === category)
    if (sub) list = list.filter((p) => (p.subcat || '').toLowerCase() === sub)

    if (q) {
        list = list.filter((p) => {
            const hay = [
                p.title,
                p.author,
                (p.tags || []).join(' '),
                p.publisher || '',
                p.format || '',
                p.language || '',
                p.synopsis || '',
                p.description || '',
                String(p.year || ''),
            ]
                .join(' ')
                .toLowerCase()

            return hay.includes(q)
        })
    }

    if (flags === 'new') list = list.filter((p) => p.isNew)
    if (flags === 'best') list = list.filter((p) => p.isBestSeller)
    if (flags === 'rec') list = list.filter((p) => p.isRecommended)

    // Orden estable: recomendados/bestsellers primero, luego por título
    list.sort((a, b) => {
        const scoreA = (a.isRecommended ? 2 : 0) + (a.isBestSeller ? 1 : 0)
        const scoreB = (b.isRecommended ? 2 : 0) + (b.isBestSeller ? 1 : 0)
        if (scoreA !== scoreB) return scoreB - scoreA
        return String(a.title || '').localeCompare(String(b.title || ''), 'es', { sensitivity: 'base' })
    })

    return list
}
