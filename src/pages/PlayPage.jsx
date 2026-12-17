import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CloudOff, Gamepad2, MonitorPlay, ShieldAlert } from 'lucide-react'
import { del, get } from '../lib/api'

export default function PlayPage() {
  const { sessionId } = useParams()
  const [session, setSession] = useState(null)
  const [error, setError] = useState('')
  const [stopping, setStopping] = useState(false)
  useEffect(() => { get(`/sessions/${sessionId}`).then(({ session }) => setSession(session)).catch((err) => setError(err.message)) }, [sessionId])

  async function stopSession() {
    setStopping(true)
    try { const result = await del(`/sessions/${sessionId}`); setSession((current) => ({ ...current, ...result.session })) }
    catch (err) { setError(err.message) } finally { setStopping(false) }
  }

  return (
    <section className="app-page">
      <Link to="/dashboard" className="back-link"><ArrowLeft size={15}/> Back to dashboard</Link>
      {error && <div className="state-panel error-panel">{error}</div>}
      <div className="stream-stage">
        <div className="stream-stars"/><div className="stream-console"><CloudOff size={38}/><span className="page-eyebrow">STREAMING PROVIDER NOT CONNECTED</span><h1>{session?.game?.title || 'Your game session'}</h1><p>This project is ready to request a cloud session, but no GPU host or game-streaming provider is connected yet.</p><div className="stream-status">{session ? `Session ${session.status.replaceAll('_',' ')} · ${session.id.slice(-8)}` : 'Loading session...'}</div><div className="stream-actions"><Link to="/games" className="app-secondary">Browse more games</Link>{session && !['STOPPED','FAILED'].includes(session.status) && <button className="app-primary" onClick={stopSession} disabled={stopping}>{stopping ? 'Stopping...' : 'Stop request'}</button>}</div></div>
      </div>
      <div className="detail-columns"><article className="surface-panel"><MonitorPlay size={20}/><h2>What connects next?</h2><p>A GPU worker pool, game images, session allocator, TURN/STUN and a low-latency WebRTC streaming gateway. The API adapter boundary is in <code>server/lib/streaming</code>.</p></article><article className="surface-panel"><ShieldAlert size={20}/><h2>No fake play button</h2><p>NebulaPlay does not pretend a game is streaming. The session request is stored and clearly marked until a real provider is configured.</p></article></div>
    </section>
  )
}
