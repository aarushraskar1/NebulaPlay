import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/auth'

export default function ProtectedRoute({ children, admin = false }) {
  const token = useAuthStore((state) => state.token)
  const user = useAuthStore((state) => state.user)
  const location = useLocation()
  if (!token) return <Navigate to="/login" replace state={{ from: location.pathname }}/>
  if (admin && user?.role !== 'ADMIN') return <Navigate to="/dashboard" replace/>
  return children
}
