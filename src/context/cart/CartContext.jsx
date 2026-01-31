import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'elkar_cart_v1'

function safeParse(json, fallback) {
    try {
        const v = JSON.parse(json)
        return v ?? fallback
    } catch {
        return fallback
    }
}

const initialState = { items: [] }

function cartReducer(state, action) {
    switch (action.type) {
        case 'HYDRATE':
            return action.payload ?? state

        case 'ADD_ITEM': {
            const p = action.payload
            if (!p?.id) return state
            const existing = state.items.find((i) => i.id === p.id)
            if (existing) {
                return {
                    ...state,
                    items: state.items.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i)),
                }
            }
            return {
                ...state,
                items: [
                    ...state.items,
                    {
                        id: p.id,
                        nombre: p.nombre,
                        precio: Number(p.precio) || 0,
                        imagen: p.imagen,
                        categoria: p.categoria,
                        qty: 1,
                    },
                ],
            }
        }

        case 'SET_QTY': {
            const { id, qty } = action.payload
            const nextQty = Math.max(0, Number(qty) || 0)
            return {
                ...state,
                items:
                    nextQty === 0
                        ? state.items.filter((i) => i.id !== id)
                        : state.items.map((i) => (i.id === id ? { ...i, qty: nextQty } : i)),
            }
        }

        case 'INC':
            return {
                ...state,
                items: state.items.map((i) => (i.id === action.payload ? { ...i, qty: i.qty + 1 } : i)),
            }

        case 'DEC':
            return {
                ...state,
                items: state.items
                    .map((i) => (i.id === action.payload ? { ...i, qty: i.qty - 1 } : i))
                    .filter((i) => i.qty > 0),
            }

        case 'REMOVE':
            return { ...state, items: state.items.filter((i) => i.id !== action.payload) }

        case 'CLEAR':
            return { ...state, items: [] }

        default:
            return state
    }
}

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, initialState)

    useEffect(() => {
        const saved = safeParse(localStorage.getItem(STORAGE_KEY), null)
        if (saved?.items) dispatch({ type: 'HYDRATE', payload: saved })
    }, [])

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }, [state])

    const totals = useMemo(() => {
        const count = state.items.reduce((acc, i) => acc + i.qty, 0)
        const subtotal = state.items.reduce((acc, i) => acc + i.qty * i.precio, 0)
        return { count, subtotal }
    }, [state.items])

    const api = useMemo(
        () => ({
            items: state.items,
            count: totals.count,
            subtotal: totals.subtotal,
            addItem: (product) => dispatch({ type: 'ADD_ITEM', payload: product }),
            setQty: (id, qty) => dispatch({ type: 'SET_QTY', payload: { id, qty } }),
            inc: (id) => dispatch({ type: 'INC', payload: id }),
            dec: (id) => dispatch({ type: 'DEC', payload: id }),
            remove: (id) => dispatch({ type: 'REMOVE', payload: id }),
            clear: () => dispatch({ type: 'CLEAR' }),
        }),
        [state.items, totals.count, totals.subtotal]
    )

    return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart() {
    const ctx = useContext(CartContext)
    if (!ctx) throw new Error('useCart must be used within CartProvider')
    return ctx
}
