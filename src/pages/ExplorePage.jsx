import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search, SlidersHorizontal, Star } from 'lucide-react'
import { get } from '../lib/api'

export default function ExplorePage() {
  const [games, setGames] = useState([])
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    get('/games').then(({ games }) => { if (active) setGames(games) })
      .catch((err) => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const genres = ['All', ...new Set(games.map((game) => game.genre.split('/')[0].trim()))]
  const visible = games.filter((game) => {
    const matchesSearch = `${game.title} ${game.summary}`.toLowerCase().includes(search.toLowerCase())
    const matchesGenre = genre === 'All' || game.genre.toLowerCase().includes(genre.toLowerCase())
    return matchesSearch && matchesGenre
  })

  return (
    <section className="app-page">
      <div className="page-heading"><div><span className="page-eyebrow">THE NEBULAPLAY LIBRARY</span><h1>Explore <em>games.</em></h1><p>Find your next world. Launch from the cloud when streaming is connected.</p></div><span className="heading-orb">NP / 01</span></div>
      <div className="library-tools"><label className="library-search"><Search size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search titles and worlds..."/></label><div className="genre-filter"><SlidersHorizontal size={15}/>{genres.map((item) => <button key={item} className={genre === item ? 'selected' : ''} onClick={() => setGenre(item)}>{item}</button>)}</div></div>
      {loading && <div className="state-panel">Loading the game library...</div>}
      {error && <div className="state-panel error-panel">The game service is unavailable: {error}. Start the API and database, then refresh.</div>}
      {!loading && !error && <div className="library-grid">{visible.map((game) => <Link to={`/games/${game.slug}`} className="library-card" key={game.id}><div className="library-card-image" style={{ backgroundImage: `url(${game.cardImage})` }}><span>{game.tags?.[0] || game.genre}</span><ArrowUpRight size={18}/></div><div className="library-card-copy"><div><h2>{game.title}</h2><p>{game.summary}</p></div><div className="library-card-rating"><Star size={13} fill="currentColor"/>{game.rating.toFixed(1)}</div></div><div className="library-card-meta"><span>{game.genre}</span><span>{game.players}</span></div></Link>)}</div>}
      {!loading && !error && visible.length === 0 && <div className="state-panel">No games match that search. Try another title or genre.</div>}
    </section>
  )
}
