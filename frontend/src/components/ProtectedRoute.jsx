
import { Navigate, Outlet } from 'react-router-dom'
import { getCurrentUser } from '../services/authService'

function ProtectedRoute() {
    const user = getCurrentUser()

    return user ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute
