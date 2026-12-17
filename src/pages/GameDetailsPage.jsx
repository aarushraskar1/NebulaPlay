import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Gamepad2, Play, Star } from 'lucide-react'
import { get, post } from '../lib/api'
import { useAuthStore } from '../store/auth'

export default function GameDetailsPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [launching, setLaunching] = useState(false)

  useEffect(() => {
    let active = true
    get(`/games/${slug}`).then(({ game }) => { if (active) setGame(game) })
      .catch((err) => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [slug])

  async function launch() {
    if (!token) return navigate('/login', { state: { from: `/games/${slug}` } })
    setLaunching(true)
    try {
      const result = await post('/sessions', { gameId: game.id })
      navigate(`/play/${result.session.id}`)
    } catch (err) { setError(err.message) } finally { setLaunching(false) }
  }

  if (loading) return <section className="app-page"><div className="state-panel">Loading game details...</div></section>
  if (error && !game) return <section className="app-page"><div className="state-panel error-panel">{error}</div><Link className="back-link" to="/games"><ArrowLeft size={15}/> Back to games</Link></section>
  if (!game) return null

  return (
    <section className="app-page">
      <Link className="back-link" to="/games"><ArrowLeft size={15}/> Back to library</Link>
      <div className="game-detail-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(5,7,22,.95),rgba(5,7,22,.58) 56%,rgba(5,7,22,.25)),url(${game.heroImage})` }}>
        <div className="game-detail-copy"><span className="page-eyebrow">{game.genre}</span><h1>{game.title}</h1><p>{game.summary}</p><div className="detail-rating"><Star size={15} fill="currentColor"/>{game.rating.toFixed(1)} <span>•</span> {game.players}</div><button className="app-primary" onClick={launch} disabled={launching}><Play size={16} fill="currentColor"/>{launching ? 'Preparing session...' : 'Start cloud session'}<ArrowRight size={16}/></button>{error && <p className="inline-error">{error}</p>}</div>
      </div>
      <div className="detail-columns"><article className="surface-panel"><span className="page-eyebrow">ABOUT THE GAME</span><h2>Enter the experience.</h2><p>{game.description}</p></article><article className="surface-panel"><span className="page-eyebrow">SUPPORTED DEVICES</span><div className="device-list">{(game.platform || ['PC','Browser']).map((platform) => <span key={platform}><CheckCircle2 size={15}/>{platform}</span>)}</div><p className="muted-note">Device support is catalogue metadata. Actual browser streaming depends on the connected provider.</p></article></div>
    </section>
  )
}
