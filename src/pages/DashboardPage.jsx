import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock3, Gamepad2, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { get } from '../lib/api'
import { useAuthStore } from '../store/auth'

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => { get('/account/overview').then(setData).catch((err) => setError(err.message)) }, [])
  return (
    <section className="app-page">
      <div className="page-heading"><div><span className="page-eyebrow">PLAYER CONTROL CENTER</span><h1>Welcome back, <em>{user?.name?.split(' ')[0] || 'Player'}.</em></h1><p>Your games, sessions and membership in one place.</p></div><span className="heading-orb">PLAYER / 01</span></div>
      {error && <div className="state-panel error-panel">{error}</div>}
      <div className="dashboard-stats"><div className="metric-card"><span><Gamepad2 size={18}/></span><small>TOTAL SESSIONS</small><strong>{data?.stats?.totalSessions ?? '—'}</strong></div><div className="metric-card"><span><Sparkles size={18}/></span><small>MEMBERSHIPS</small><strong>{data?.subscriptions?.filter((s) => s.status === 'ACTIVE').length ?? '—'}</strong></div><div className="metric-card"><span><Clock3 size={18}/></span><small>ACCOUNT SINCE</small><strong>{data?.user?.createdAt ? new Date(data.user.createdAt).getFullYear() : '—'}</strong></div></div>
      <div className="dashboard-columns"><article className="surface-panel"><div className="panel-heading"><div><span className="page-eyebrow">RECENT ACTIVITY</span><h2>Your sessions</h2></div><Zap size={19}/></div>{data?.sessions?.length ? <div className="activity-list">{data.sessions.map((session) => <div className="activity-row" key={session.id}><img src={session.game.cardImage} alt=""/><div><b>{session.game.title}</b><small>{new Date(session.createdAt).toLocaleString()}</small></div><span className={`status-pill ${session.status.toLowerCase()}`}>{session.status.replaceAll('_',' ')}</span></div>)}</div> : <div className="empty-state"><Gamepad2 size={26}/><b>No sessions yet</b><span>Your next game is waiting in the library.</span><Link to="/games">Explore games <ArrowRight size={14}/></Link></div>}</article>
      <article className="surface-panel"><div className="panel-heading"><div><span className="page-eyebrow">ACCOUNT</span><h2>Player profile</h2></div><ShieldCheck size={19}/></div><div className="profile-details"><div><small>DISPLAY NAME</small><b>{data?.user?.name || user?.name || '—'}</b></div><div><small>EMAIL</small><b>{data?.user?.email || user?.email || '—'}</b></div><div><small>ROLE</small><b>{data?.user?.role || user?.role || 'PLAYER'}</b></div></div><Link className="text-action" to="/membership">Manage membership <ArrowRight size={14}/></Link>{user?.role === 'ADMIN' && <Link className="text-action" to="/admin">Open admin console <ArrowRight size={14}/></Link>}</article></div>
    </section>
  )
}
