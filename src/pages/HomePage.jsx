import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowRight, ArrowUpRight, Bell, ChevronRight, Cloud, Cpu, Gamepad2,
  Globe2, Infinity as InfinityIcon, Menu, Monitor, Play, Search, ShieldCheck,
  Sparkles, Smartphone, X, Zap
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import GameCard from '../components/GameCard'
import HeroController from '../components/HeroController'
import { post } from '../lib/api'

gsap.registerPlugin(ScrollTrigger)

const games = [
  { title: 'Eclipse Protocol', genre: 'ACTION · ADVENTURE', tag: 'HOT RIGHT NOW', players: 'Co-op', rating: '4.9', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Horizon Drift', genre: 'OPEN WORLD · RPG', tag: 'EDITOR PICK', players: 'Single player', rating: '4.8', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Shadowfall', genre: 'HERO · ACTION', tag: 'TRENDING', players: 'Multiplayer', rating: '4.9', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Frostborn', genre: 'FANTASY · RPG', tag: 'NEW SEASON', players: 'Co-op', rating: '4.7', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Neon District', genre: 'SCI-FI · ACTION', tag: 'COMMUNITY PICK', players: 'Multiplayer', rating: '4.8', image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1000&q=85' },
]

const navItems = [
  { label: 'Home', href: '#top' },
  { label: 'Games', href: '#games' },
  { label: 'Cloud Gaming', href: '#features' },
  { label: 'Pricing', href: '#membership' },
  { label: 'About', href: '#about' },
]

export default function App() {
  useSmoothScroll()
  const pageRef = useRef(null)
  const heroVisualRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [showWaitlist, setShowWaitlist] = useState(false)
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  const [waitlistError, setWaitlistError] = useState('')

  const visibleGames = useMemo(
    () => games.filter((game) => game.title.toLowerCase().includes(searchTerm.toLowerCase())),
    [searchTerm],
  )

  function handleHeroPointerMove(event) {
    if (event.pointerType === 'touch' || !heroVisualRef.current) return
    const bounds = heroVisualRef.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    heroVisualRef.current.style.setProperty('--scene-rotate-x', `${(-y * 9).toFixed(2)}deg`)
    heroVisualRef.current.style.setProperty('--scene-rotate-y', `${(x * 13).toFixed(2)}deg`)
    heroVisualRef.current.style.setProperty('--pointer-x', `${((x + 0.5) * 100).toFixed(1)}%`)
    heroVisualRef.current.style.setProperty('--pointer-y', `${((y + 0.5) * 100).toFixed(1)}%`)
  }

  function resetHeroPointer() {
    if (!heroVisualRef.current) return
    heroVisualRef.current.style.setProperty('--scene-rotate-x', '0deg')
    heroVisualRef.current.style.setProperty('--scene-rotate-y', '0deg')
  }

  async function submitWaitlist(event) {
    event.preventDefault()
    setWaitlistError('')
    try {
      await post('/waitlist', { email })
      setJoined(true)
    } catch (error) {
      setWaitlistError(error.message || 'Could not save your email. Try again.')
    }
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-eyebrow', { y: 18, opacity: 0, duration: 0.7, delay: 0.1, ease: 'power3.out' })
      gsap.from('.hero-title-line', { yPercent: 115, opacity: 0, duration: 1.05, stagger: 0.11, delay: 0.18, ease: 'power4.out' })
      gsap.from('.hero-subtitle, .hero-description, .hero-actions, .hero-benefits', {
        y: 24, opacity: 0, duration: 0.8, stagger: 0.1, delay: 0.65, ease: 'power3.out',
      })
      gsap.to('.hero-beam', { x: '150%', duration: 3.2, repeat: -1, repeatDelay: 1.4, ease: 'power2.inOut' })
      gsap.to('.space-star', {
        y: 'random(-22,22)', x: 'random(-12,12)', opacity: 'random(0.25,0.95)',
        duration: 'random(2.8,5)', stagger: { each: 0.08, from: 'random' }, repeat: -1, yoyo: true, ease: 'sine.inOut',
      })
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(element, { y: 35, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.75, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        })
      })
    }, pageRef)
    return () => ctx.revert()
  }, [])

  return (
    <main ref={pageRef} className="app-shell">
      <div className="film-grain" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="NebulaPlay home">
          <img className="brand-logo" src="/nebulaplay-mark.svg" alt="" />
          <span className="brand-word">NEBULA<span>PLAY</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item, index) => (
            <a className={index === 0 ? 'active' : ''} href={item.href} key={item.label}>{item.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <label className="search-pill">
            <Search size={15} />
            <input aria-label="Search games" placeholder="Search games..." value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); if (event.target.value) document.querySelector('#games')?.scrollIntoView({ behavior: 'smooth' }) }} />
            <kbd>⌘K</kbd>
          </label>
          <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setShowWaitlist(true)}><Bell size={17}/><i /></button>
          <button className="sign-in-button" onClick={() => setShowWaitlist(true)}>Sign in</button>
        </div>

        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            {navItems.map((item) => <a href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>{item.label}<ChevronRight size={15}/></a>)}
            <button onClick={() => { setMenuOpen(false); setShowWaitlist(true) }}>Sign in <ArrowUpRight size={15}/></button>
          </motion.nav>
        )}
      </AnimatePresence>

      <section className="hero" id="top">
        <div className="cosmic-bg" />
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />
        <div className="star-field" aria-hidden="true">
          {Array.from({ length: 34 }, (_, i) => <i className="space-star" key={i} style={{ left: `${(i * 29 + 7) % 100}%`, top: `${(i * 47 + 11) % 100}%`, animationDelay: `${(i % 7) * -0.6}s` }} />)}
        </div>

        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="eyebrow-bolt"><Zap size={12} fill="currentColor"/></span> NEXT-GEN CLOUD GAMING</div>
          <h1><span className="hero-title-line">NEBULA<span>PLAY</span></span></h1>
          <h2 className="hero-subtitle">Play Instantly. Anywhere. Anytime.</h2>
          <p className="hero-description">Stream the worlds you love in stunning detail, powered by next-generation cloud technology. Your next adventure is one click away.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => setShowWaitlist(true)}><Play size={15} fill="currentColor"/> Start Playing <ArrowRight size={17}/></button>
            <a className="secondary-btn" href="#games"><span><Gamepad2 size={16}/></span> Explore Games</a>
          </div>
          <div className="hero-benefits">
            <div><Zap size={17}/><span>Ultra Low Latency</span></div>
            <div><Cloud size={19}/><span>4K Streaming</span></div>
            <div><Globe2 size={17}/><span>Play Anywhere</span></div>
          </div>
        </div>

        <div className="hero-visual" ref={heroVisualRef} onPointerMove={handleHeroPointerMove} onPointerLeave={resetHeroPointer}>
          <div className="visual-spotlight" />
          <HeroController />
          <div className="hero-floating-card cloud-card"><span className="floating-icon"><Cloud size={20}/></span><span><b>Cloud Gaming</b><small>AAA games instantly</small></span><i className="status-dot"/></div>
          <div className="hero-floating-card speed-card"><span className="floating-icon"><Zap size={18}/></span><span><b>Ultra Fast</b><small>Low latency play</small></span><i className="status-dot"/></div>
          <div className="hero-beam" />
        </div>

        <div className="hero-bottom-glow" />
        <div className="hero-edge-label">PLAY WITHOUT LIMITS <span>—</span> NEBULAPLAY CLOUD</div>
      </section>

      <section className="trending-section" id="games">
        <div className="trending-heading reveal">
          <div className="trending-title"><span className="flame-mark">✦</span><div><small>THE COMMUNITY FAVOURITES</small><h2>TRENDING <em>NOW</em></h2></div></div>
          <a href="#features" className="view-all">View all games <ArrowRight size={15}/></a>
        </div>
        <div className="games-rail">
          {visibleGames.length ? visibleGames.map((game, index) => <GameCard game={game} index={index} key={game.title}/>) : <div className="no-games">No games match “{searchTerm}”. Try another title.</div>}
        </div>
      </section>

      <section className="feature-strip" id="features">
        <motion.article className="feature-tile gpu-tile reveal" whileHover={{ y: -6, scale: 1.012 }} transition={{ duration: 0.25 }}>
          <div className="feature-art gpu-art"><div className="gpu-chip"><Cpu size={42}/><span>NP / GPU</span></div><div className="gpu-circuit"/></div>
          <div className="feature-tile-copy"><span className="feature-kicker">POWERED FOR PERFORMANCE</span><h3>Powered by<br/><em>next-gen GPUs</em></h3><p>Big worlds. Beautiful detail. No hardware limits.</p><a href="#membership">Discover more <ArrowUpRight size={14}/></a></div>
        </motion.article>
        <motion.article className="feature-tile device-tile reveal" whileHover={{ y: -6, scale: 1.012 }} transition={{ duration: 0.25 }}>
          <div className="feature-art device-art"><div className="device-orbit"><Monitor size={48}/><Smartphone size={25}/></div><div className="device-glow"/></div>
          <div className="feature-tile-copy"><span className="feature-kicker">ONE ACCOUNT. EVERY SCREEN.</span><h3>Play on <em>any device</em></h3><p>PC, Mac, mobile, tablet and more.</p><a href="#about">See how it works <ArrowUpRight size={14}/></a></div>
        </motion.article>
        <motion.article className="feature-tile unlimited-tile reveal" whileHover={{ y: -6, scale: 1.012 }} transition={{ duration: 0.25 }}>
          <div className="feature-art infinity-art"><InfinityIcon size={116}/><div className="infinity-rings"/></div>
          <div className="feature-tile-copy"><span className="feature-kicker">YOUR LIBRARY, YOUR RULES</span><h3>Unlimited <em>gaming</em></h3><p>No downloads. No waiting. Just play.</p><a href="#membership">Explore membership <ArrowUpRight size={14}/></a></div>
        </motion.article>
      </section>

      <section className="membership-strip" id="membership">
        <div><span className="membership-orb"><Sparkles size={18}/></span><span><b>Ready to enter the Nebula?</b><small>Get launch updates and be first through the portal.</small></span></div>
        <button className="membership-cta" onClick={() => setShowWaitlist(true)}>Get early access <ArrowRight size={16}/></button>
      </section>

      <footer className="footer" id="about">
        <a className="brand" href="#top"><img className="brand-logo" src="/nebulaplay-mark.svg" alt=""/><span className="brand-word">NEBULA<span>PLAY</span></span></a>
        <span>© 2026 NEBULAPLAY. BUILT FOR THE NEXT LEVEL.</span>
        <div><a href="#games">Games</a><a href="#features">Cloud gaming</a><a href="#top">Back to top ↑</a></div>
      </footer>

      <AnimatePresence>
        {showWaitlist && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowWaitlist(false)}>
            <motion.div className="waitlist-modal" initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.3 }} onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowWaitlist(false)} aria-label="Close"><X size={19}/></button>
              <div className="eyebrow"><span/> EARLY ACCESS</div>
              {joined ? (
                <><h3>YOU'RE<br/><em>ON THE LIST.</em></h3><p>Thanks for your interest. This demo records your sign-up locally for this session.</p><button className="primary-btn" onClick={() => setShowWaitlist(false)}>Back to NebulaPlay <ArrowRight size={17}/></button></>
              ) : (
                <><h3>GET IN<br/><em>BEFORE LAUNCH.</em></h3><p>Join the NebulaPlay early access list and be part of the next era of gaming.</p><form onSubmit={submitWaitlist}><label htmlFor="email">EMAIL ADDRESS</label><input id="email" type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required/><button className="primary-btn" type="submit">Request early access <ArrowRight size={17}/></button></form><small className="modal-note">{waitlistError || "No spam. Just launch news and access updates."}</small></>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}