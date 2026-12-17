import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowRight, ArrowUpRight, Bell, Cloud, Cpu, Gamepad2, Globe2,
  Infinity as InfinityIcon, Menu, Monitor, Play, Search, Sparkles,
  Smartphone, X, Zap
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import GameCard from '../components/GameCard'
import { post } from '../lib/api'

gsap.registerPlugin(ScrollTrigger)

const games = [
  { slug: 'eclipse-protocol', title: 'Eclipse Protocol', genre: 'ACTION · ADVENTURE', tag: 'FEATURED', players: 'Co-op', rating: '4.9', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=85' },
  { slug: 'horizon-drift', title: 'Horizon Drift', genre: 'RACING · OPEN WORLD', tag: 'TRENDING', players: 'Multiplayer', rating: '4.8', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=85' },
  { slug: 'shadowfall', title: 'Shadowfall', genre: 'SCI-FI · ADVENTURE', tag: 'PLAYER FAVOURITE', players: 'Single player', rating: '4.9', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85' },
  { slug: 'frostborn', title: 'Frostborn', genre: 'FANTASY · RPG', tag: 'NEW SEASON', players: 'Co-op', rating: '4.7', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=85' },
  { slug: 'neon-district', title: 'Neon District', genre: 'ACTION · SCI-FI', tag: 'COMMUNITY PICK', players: 'Multiplayer', rating: '4.8', image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1000&q=85' },
]

const navItems = [
  { label: 'Discover', href: '#top' },
  { label: 'Games', href: '#games' },
  { label: 'Cloud gaming', href: '#features' },
  { label: 'Membership', href: '/membership' },
]

export default function HomePage() {
  useSmoothScroll()
  const pageRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [showWaitlist, setShowWaitlist] = useState(false)
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  const [waitlistError, setWaitlistError] = useState('')

  const visibleGames = useMemo(
    () => games.filter((game) => (game.title + ' ' + game.genre).toLowerCase().includes(searchTerm.toLowerCase())),
    [searchTerm],
  )

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.store-hero-copy > *', {
        y: 24, opacity: 0, duration: 0.7, stagger: 0.09, delay: 0.08, ease: 'power3.out',
      })
      gsap.from('.store-hero-art', {
        opacity: 0, scale: 1.035, duration: 1.1, delay: 0.15, ease: 'power2.out',
      })
      gsap.utils.toArray('.reveal-on-scroll').forEach((element) => {
        gsap.fromTo(element, { y: 22, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.65, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        })
      })
    }, pageRef)
    return () => ctx.revert()
  }, [])

  async function submitWaitlist(event) {
    event.preventDefault()
    setWaitlistError('')
    try {
      await post('/waitlist', { email })
      setJoined(true)
    } catch (error) {
      setWaitlistError(error.message || 'Could not save your email. Please try again.')
    }
  }

  return (
    <main ref={pageRef} className="storefront">
      <header className="store-header">
        <a className="store-brand" href="#top" aria-label="NebulaPlay home">
          <img src="/nebulaplay-mark.svg" alt="" />
          <span>NEBULA<span>PLAY</span></span>
        </a>
        <nav className="store-nav" aria-label="Main navigation">
          {navItems.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
          <a href="#about">About</a>
        </nav>
        <div className="store-header-actions">
          <label className="store-search">
            <Search size={15}/>
            <input aria-label="Search games" placeholder="Search games" value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); if (event.target.value) document.querySelector('#games')?.scrollIntoView({ behavior: 'smooth' }) }}/>
            <kbd>/</kbd>
          </label>
          <button className="store-icon-button" aria-label="Notifications" onClick={() => setShowWaitlist(true)}><Bell size={17}/></button>
          <a className="store-signin" href="/login">Sign in</a>
        </div>
        <button className="store-mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="store-mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            {navItems.map((item) => <a href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={15}/></a>)}
            <a href="/login" onClick={() => setMenuOpen(false)}>Sign in<ArrowUpRight size={15}/></a>
          </motion.nav>
        )}
      </AnimatePresence>

      <section className="store-hero" id="top">
        <div className="store-hero-art">
          <img src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=2000&q=90" alt="A carefully built gaming setup with a large display and ambient room lighting"/>
        </div>
        <div className="store-hero-shade"/>
        <div className="store-hero-copy">
          <div className="store-eyebrow"><span/> YOUR NEXT GAME STARTS HERE</div>
          <h1>MAKE TIME<br/>FOR <em>PLAY.</em></h1>
          <p>Discover great games, find your next favourite, and pick up where you left off. Your library travels with you.</p>
          <div className="store-hero-actions">
            <a className="store-primary" href="/games">Explore games <ArrowRight size={17}/></a>
            <a className="store-secondary" href="/membership">View membership</a>
          </div>
          <div className="store-proof">
            <span><Gamepad2 size={16}/> A library built for players</span>
            <span><Monitor size={16}/> Play across your screens</span>
          </div>
        </div>
        <div className="hero-art-caption"><span>NEBULAPLAY / FEATURED</span><span>01 — DISCOVER</span></div>
      </section>

      <section className="store-section trending-store" id="games">
        <div className="store-section-heading reveal-on-scroll">
          <div><span className="store-overline">PICK YOUR NEXT ADVENTURE</span><h2>Popular <em>right now</em></h2></div>
          <a href="/games" className="store-view-all">Browse all games <ArrowUpRight size={16}/></a>
        </div>
        <div className="store-game-rail">
          {visibleGames.length ? visibleGames.map((game, index) => <GameCard game={game} index={index} key={game.slug}/>) : <div className="store-empty">No games match that search. Try another title.</div>}
        </div>
      </section>

      <section className="store-feature-section" id="features">
        <div className="store-section-heading reveal-on-scroll"><div><span className="store-overline">BUILT AROUND YOUR GAME TIME</span><h2>Less setup. <em>More play.</em></h2></div></div>
        <div className="store-feature-grid">
          <motion.article className="store-feature-card reveal-on-scroll" whileHover={{ y: -4 }} transition={{ duration: 0.22 }}>
            <div className="store-feature-icon"><Cloud size={23}/></div><span className="store-overline">YOUR LIBRARY</span><h3>One place for<br/>your games.</h3><p>Keep your growing collection easy to find and ready for your next session.</p><a href="/games">Explore library <ArrowRight size={15}/></a>
          </motion.article>
          <motion.article className="store-feature-card reveal-on-scroll" whileHover={{ y: -4 }} transition={{ duration: 0.22 }}>
            <div className="store-feature-icon"><Globe2 size={23}/></div><span className="store-overline">YOUR DEVICES</span><h3>Pick up on<br/>your own terms.</h3><p>A familiar experience across desktop, laptop and supported devices.</p><a href="/games">Find a game <ArrowRight size={15}/></a>
          </motion.article>
          <motion.article className="store-feature-card reveal-on-scroll" whileHover={{ y: -4 }} transition={{ duration: 0.22 }}>
            <div className="store-feature-icon"><InfinityIcon size={25}/></div><span className="store-overline">YOUR MEMBERSHIP</span><h3>Make more room<br/>for play.</h3><p>Choose a membership when you are ready for more from NebulaPlay.</p><a href="/membership">Compare plans <ArrowRight size={15}/></a>
          </motion.article>
        </div>
      </section>

      <section className="store-bottom-cta" id="about">
        <div><span className="store-overline">WELCOME TO NEBULAPLAY</span><h2>Find your next <em>favourite.</em></h2><p>Get launch updates and be first to hear what's new.</p></div>
        <button className="store-primary" onClick={() => setShowWaitlist(true)}>Join the player list <ArrowRight size={16}/></button>
      </section>

      <footer className="store-footer">
        <a className="store-brand" href="#top"><img src="/nebulaplay-mark.svg" alt=""/><span>NEBULA<span>PLAY</span></span></a>
        <span>© 2026 NEBULAPLAY. MADE FOR PLAYERS.</span>
        <div><a href="/games">Games</a><a href="/membership">Membership</a><a href="#top">Back to top ↑</a></div>
      </footer>

      <AnimatePresence>
        {showWaitlist && (
          <motion.div className="store-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowWaitlist(false)}>
            <motion.div className="store-waitlist-modal" initial={{ opacity: 0, y: 18, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.99 }} transition={{ duration: 0.24 }} onClick={(event) => event.stopPropagation()}>
              <button className="store-modal-close" onClick={() => setShowWaitlist(false)} aria-label="Close"><X size={18}/></button>
              <span className="store-overline">EARLY ACCESS</span>
              {joined ? <><h3>YOU'RE ON<br/>THE LIST.</h3><p>Thanks for signing up. We'll share NebulaPlay launch updates with you.</p><button className="store-primary" onClick={() => setShowWaitlist(false)}>Back to NebulaPlay <ArrowRight size={16}/></button></> : <><h3>BE FIRST<br/>TO <em>PLAY.</em></h3><p>Leave your email for product updates and early access news.</p><form onSubmit={submitWaitlist}><label htmlFor="waitlist-email">EMAIL ADDRESS</label><input id="waitlist-email" type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required/><button className="store-primary" type="submit">Join the list <ArrowRight size={16}/></button></form><small className="store-modal-note">{waitlistError || 'No spam. Just useful updates.'}</small></>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
