import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth/AuthContext'

export default function ProtectedRoute({ children }) {
    const auth = useAuth()
    const location = useLocation()

    if (!auth.isAuthed) {
        const next = encodeURIComponent(location.pathname + location.search)
        return <Navigate to={`/login?next=${next}`} replace />
    }

    return children
}
