import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Gamepad2, LayoutDashboard, LogOut, Menu, Search, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { useAuthStore } from '../store/auth'

const links = [
  { to: '/games', label: 'Explore games', icon: Search },
  { to: '/membership', label: 'Membership', icon: Sparkles },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
]

export default function PlatformLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  return (
    <div className="platform-shell">
      <header className="platform-header">
        <Link to="/" className="platform-brand"><img src="/nebulaplay-mark.svg" alt=""/><span>NEBULA<em>PLAY</em></span></Link>
        <nav className={menuOpen ? 'platform-nav open' : 'platform-nav'}>
          {links.map((link) => <NavLink key={link.to} to={link.to} onClick={() => setMenuOpen(false)}>{link.label}</NavLink>)}
        </nav>
        <div className="platform-account">
          {user ? <><span className="account-name">{user.name}</span><button className="small-ghost" onClick={() => { logout(); navigate('/') }}><LogOut size={14}/> Sign out</button></> : <><Link to="/login" className="small-ghost">Sign in</Link><Link to="/register" className="small-primary">Create account</Link></>}
        </div>
        <button className="platform-menu" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>
      <div className="platform-content"><Outlet/></div>
      <footer className="platform-footer"><Link to="/" className="platform-brand"><img src="/nebulaplay-mark.svg" alt=""/><span>NEBULA<em>PLAY</em></span></Link><span>Cloud gaming, beyond boundaries.</span><span>© 2026 NebulaPlay</span></footer>
    </div>
  )
}
