import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)
const STORAGE_KEY = 'elkar_auth_v1'

function safeParse(json, fallback) {
    try {
        const v = JSON.parse(json)
        return v ?? fallback
    } catch {
        return fallback
    }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    useEffect(() => {
        const saved = safeParse(localStorage.getItem(STORAGE_KEY), null)
        if (saved?.user) setUser(saved.user)
    }, [])

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ user }))
    }, [user])

    const api = useMemo(
        () => ({
            user,
            isAuthed: Boolean(user),
            login: async ({ email, password }) => {
                if (!email || !password) throw new Error('Introduce email y contraseña')
                const fakeUser = {
                    email,
                    name: email.split('@')[0],
                    role: 'user',
                }
                setUser(fakeUser)
                return fakeUser
            },
            logout: () => setUser(null),
        }),
        [user]
    )

    return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
