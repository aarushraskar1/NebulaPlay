import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Gamepad2, ShieldCheck } from 'lucide-react'
import { post } from '../lib/api'
import { useAuthStore } from '../store/auth'

export default function AuthPage({ mode = 'login' }) {
  const isRegister = mode === 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const setAuth = useAuthStore((state) => state.setAuth)
  const navigate = useNavigate()
  const location = useLocation()

  async function submit(event) {
    event.preventDefault()
    setBusy(true); setError('')
    try {
      const result = await post(`/auth/${mode}`, { ...(isRegister ? { name } : {}), email, password })
      setAuth(result)
      navigate(location.state?.from || '/dashboard', { replace: true })
    } catch (err) { setError(err.message) } finally { setBusy(false) }
  }

  return (
    <section className="auth-page">
      <div className="auth-art"><div className="auth-art-orbit"/><div className="auth-art-logo"><img src="/nebulaplay-mark.svg" alt=""/></div><span>YOUR NEXT WORLD IS ONE CLICK AWAY</span></div>
      <div className="auth-card"><span className="page-eyebrow">{isRegister ? 'CREATE YOUR PLAYER ID' : 'WELCOME BACK, PLAYER'}</span><h1>{isRegister ? 'Join the ' : 'Enter the '}<em>Nebula.</em></h1><p>{isRegister ? 'Create an account to save games and manage your sessions.' : 'Sign in to your NebulaPlay account and pick up where you left off.'}</p>
        <form onSubmit={submit} className="app-form">{isRegister && <label>DISPLAY NAME<input value={name} onChange={(e) => setName(e.target.value)} minLength={2} maxLength={60} placeholder="Your player name" required/></label>}<label>EMAIL ADDRESS<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="player@example.com" required/></label><label>PASSWORD<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} maxLength={128} placeholder="At least 8 characters" required/></label>{error && <div className="inline-error">{error}</div>}<button className="app-primary full-width" disabled={busy}>{busy ? 'Please wait...' : isRegister ? 'Create player account' : 'Sign in'}<ArrowRight size={16}/></button></form>
        <div className="auth-foot"><ShieldCheck size={15}/><span>Passwords are hashed on the API. Sessions use signed JWTs.</span></div><div className="auth-switch">{isRegister ? 'Already have an account?' : 'New to NebulaPlay?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create account'}</Link></div>
      </div>
    </section>
  )
}
