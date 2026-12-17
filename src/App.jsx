import { Navigate, Route, Routes } from 'react-router-dom'
import PlatformLayout from './components/PlatformLayout'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import GameDetailsPage from './pages/GameDetailsPage'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import MembershipPage from './pages/MembershipPage'
import PlayPage from './pages/PlayPage'
import AdminPage from './pages/AdminPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route element={<PlatformLayout/>}>
        <Route path="/games" element={<ExplorePage/>}/>
        <Route path="/games/:slug" element={<GameDetailsPage/>}/>
        <Route path="/login" element={<AuthPage mode="login"/>}/>
        <Route path="/register" element={<AuthPage mode="register"/>}/>
        <Route path="/membership" element={<MembershipPage/>}/>
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage/></ProtectedRoute>}/>
        <Route path="/play/:sessionId" element={<ProtectedRoute><PlayPage/></ProtectedRoute>}/>
        <Route path="/admin" element={<ProtectedRoute admin><AdminPage/></ProtectedRoute>}/>
      </Route>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes>
  )
}
