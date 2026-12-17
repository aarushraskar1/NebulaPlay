import { useEffect, useState } from 'react'
import { Activity, Gamepad2, Users, Wallet } from 'lucide-react'
import { get } from '../lib/api'

export default function AdminPage() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => { get('/admin/stats').then(setData).catch((err) => setError(err.message)) }, [])
  const stats = data?.stats || {}
  return (
    <section className="app-page">
      <div className="page-heading"><div><span className="page-eyebrow">OPERATIONS</span><h1>Admin <em>console.</em></h1><p>Platform overview and recent account activity.</p></div><span className="heading-orb">NP / OPS</span></div>
      {error && <div className="state-panel error-panel">{error}</div>}
      <div className="dashboard-stats"><div className="metric-card"><span><Users size={18}/></span><small>REGISTERED PLAYERS</small><strong>{stats.users ?? '—'}</strong></div><div className="metric-card"><span><Gamepad2 size={18}/></span><small>CATALOGUE TITLES</small><strong>{stats.games ?? '—'}</strong></div><div className="metric-card"><span><Activity size={18}/></span><small>OPEN SESSION REQUESTS</small><strong>{stats.activeSessions ?? '—'}</strong></div><div className="metric-card"><span><Wallet size={18}/></span><small>ACTIVE MEMBERSHIPS</small><strong>{stats.subscriptions ?? '—'}</strong></div></div>
      <article className="surface-panel admin-table"><span className="page-eyebrow">RECENT PLAYER ACCOUNTS</span><h2>New arrivals</h2>{data?.recentUsers?.length ? data.recentUsers.map((person) => <div className="admin-user" key={person.id}><span>{person.name.slice(0,1).toUpperCase()}</span><div><b>{person.name}</b><small>{person.email}</small></div><em>{person.role}</em></div>) : <div className="empty-state">No account activity yet.</div>}</article>
    </section>
  )
}
