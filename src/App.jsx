import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Menu, Play, ShieldCheck, Signal, Sparkles, X, Zap } from 'lucide-react'
import gsap from 'gsap'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import GameCard from './components/GameCard'
import HeroController from './components/HeroController'

const games = [
  { title: 'Phantom Protocol', genre: 'TACTICAL · ACTION', tag: 'FEATURED', players: 'Co-op', rating: '4.9', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Neon Velocity', genre: 'RACING · ARCADE', tag: 'TRENDING', players: 'Multiplayer', rating: '4.8', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=85' },
  { title: 'The Last Frontier', genre: 'OPEN WORLD · RPG', tag: 'NEW RELEASE', players: 'Single player', rating: '4.9', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Shadow Circuit', genre: 'SCI-FI · ADVENTURE', tag: 'COMMUNITY PICK', players: 'Co-op', rating: '4.7', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85' },
]

const navItems = ['Discover', 'Games', 'Membership', 'About']

export default function App() {
  useSmoothScroll()
  const heroRef = useRef(null)
  const heroVisualRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('All games')
  const [showWaitlist, setShowWaitlist] = useState(false)
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  function handleHeroPointerMove(event) {
    if (event.pointerType === 'touch' || !heroVisualRef.current) return
    const bounds = heroVisualRef.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    heroVisualRef.current.style.setProperty('--scene-rotate-x', `${(-y * 11).toFixed(2)}deg`)
    heroVisualRef.current.style.setProperty('--scene-rotate-y', `${(x * 15).toFixed(2)}deg`)
    heroVisualRef.current.style.setProperty('--pointer-x', `${((x + 0.5) * 100).toFixed(1)}%`)
    heroVisualRef.current.style.setProperty('--pointer-y', `${((y + 0.5) * 100).toFixed(1)}%`)
  }

  function resetHeroPointer() {
    if (!heroVisualRef.current) return
    heroVisualRef.current.style.setProperty('--scene-rotate-x', '0deg')
    heroVisualRef.current.style.setProperty('--scene-rotate-y', '0deg')
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker', { y: 20, opacity: 0, duration: 0.8, delay: 0.15, ease: 'power3.out' })
      gsap.from('.hero-title-line', { yPercent: 115, opacity: 0, duration: 1.1, stagger: 0.12, delay: 0.25, ease: 'power4.out' })
      gsap.from('.hero-copy, .hero-actions, .hero-stats', { y: 22, opacity: 0, duration: 0.8, stagger: 0.12, delay: 0.8, ease: 'power3.out' })
      gsap.to('.controller-aura', { scale: 1.12, opacity: 0.72, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.portal-ring-one', { rotation: 360, duration: 42, repeat: -1, ease: 'none' })
      gsap.to('.portal-ring-two', { rotation: -360, duration: 56, repeat: -1, ease: 'none' })
      gsap.to('.controller-platform', { y: 8, duration: 4.5, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.controller-particles i', { y: 'random(-22,22)', x: 'random(-18,18)', opacity: 'random(0.25,0.95)', duration: 'random(2,4)', stagger: { each: 0.09, from: 'random' }, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.fromTo(el, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const filteredGames = activeTab === 'All games' ? games : games.filter((g) => g.genre.toLowerCase().includes(activeTab.toLowerCase().split(' ')[0]))

  function submitWaitlist(e) {
    e.preventDefault()
    if (email.trim()) setJoined(true)
  }

  return (
    <main ref={heroRef}>
      <div className="noise" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="NebulaPlay home"><img className="brand-logo" src="/nebulaplay-mark.svg" alt="" /><span>NEBULA<span className="brand-accent">PLAY</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => <a key={item} href={item === 'Games' ? '#games' : item === 'Membership' ? '#membership' : item === 'About' ? '#about' : '#top'}>{item}</a>)}
        </nav>
        <div className="header-actions"><button className="login-btn" onClick={() => setShowWaitlist(true)}>Log in</button><button className="nav-cta" onClick={() => setShowWaitlist(true)}>Get early access <ArrowUpRight size={15} /></button></div>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>
      <AnimatePresence>{menuOpen && <motion.div className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{navItems.map((item) => <a key={item} href="#games" onClick={() => setMenuOpen(false)}>{item}<ArrowUpRight size={16}/></a>)}<button onClick={() => { setMenuOpen(false); setShowWaitlist(true) }}>Get early access <ArrowRight size={16}/></button></motion.div>}</AnimatePresence>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
        <div className="hero-content">
          <div className="hero-kicker"><span className="live-pulse" /> THE FUTURE OF PLAY IS HERE <span className="kicker-line" /></div>
          <h1><span className="hero-title-line">YOUR WORLD.</span><span className="hero-title-line title-outline">NO LIMITS<span className="title-period">.</span></span></h1>
          <p className="hero-copy">Jump into the games you love, on the screens you own.<br className="desktop-break" /> No downloads. No waiting. Just <strong>press play.</strong></p>
          <div className="hero-actions"><button className="primary-btn" onClick={() => setShowWaitlist(true)}>Enter the arena <ArrowRight size={18}/></button><a className="secondary-btn" href="#games"><span className="play-outline"><Play size={12} fill="currentColor"/></span> Explore games</a></div>
          <div className="hero-stats"><div><strong>4K</strong><span>ULTRA HD READY</span></div><i/><div><strong>120<span className="stat-unit">FPS</span></strong><span>FLUID GAMEPLAY</span></div><i/><div><strong>0</strong><span>DOWNLOADS NEEDED</span></div></div>
        </div>
        <div
          className="hero-visual"
          ref={heroVisualRef}
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={resetHeroPointer}
          aria-label="Interactive three-dimensional gaming controller"
        >
          <HeroController />
        </div>
        <a href="#games" className="scroll-cue"><span className="scroll-icon"><ArrowDown size={14}/></span> SCROLL TO EXPLORE</a>
        <div className="hero-side-label">PLAY WITHOUT BOUNDARIES — EST. 2026</div>
      </section>

      <section className="trust-strip" id="about"><span>YOUR GAMES. YOUR DEVICES.</span><div className="trust-items"><span><Zap size={15}/> POWERED BY THE CLOUD</span><span><ShieldCheck size={15}/> YOUR PROGRESS, SAVED</span><span><Signal size={15}/> BUILT FOR SPEED</span></div></section>

      <section className="games-section section-pad" id="games">
        <div className="section-heading reveal-up"><div><div className="eyebrow"><span/> THE PLAYGROUND</div><h2>FIND YOUR <em>NEXT</em><br/>OBSESSION.</h2></div><a href="#membership" className="text-link">Explore the library <ArrowUpRight size={17}/></a></div>
        <div className="game-toolbar reveal-up"><div className="game-tabs">{['All games', 'Action', 'Racing', 'Open world'].map((tab) => <button key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div><span className="library-count">CURATED FOR YOUR NEXT SESSION <ChevronDown size={14}/></span></div>
        <div className="games-grid">{(filteredGames.length ? filteredGames : games).map((game, i) => <GameCard game={game} index={i} key={game.title}/>)}</div>
      </section>

      <section className="feature-section section-pad" id="membership">
        <div className="feature-visual reveal-up"><img src="https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=1200&q=85" alt="Gaming setup with vivid ambient lighting"/><div className="feature-overlay"/><div className="feature-stamp"><Sparkles size={16}/> THE NEXT LEVEL</div></div>
        <div className="feature-copy reveal-up"><div className="eyebrow"><span/> POWER UP</div><h2>BIG GAMES.<br/><em>ZERO</em> BARRIERS.</h2><p>Your setup shouldn't hold you back. NebulaPlay is being built to bring high-performance gaming to the devices you already have.</p><ul><li><span><Zap size={16}/></span> Instant access, no massive downloads</li><li><span><Signal size={16}/></span> Smooth play across your screens</li><li><span><ShieldCheck size={16}/></span> Pick up where you left off</li></ul><button className="primary-btn" onClick={() => setShowWaitlist(true)}>Get launch updates <ArrowRight size={18}/></button></div>
      </section>

      <section className="cta-section section-pad"><div className="cta-glow"/><div className="eyebrow reveal-up"><span/> YOUR NEXT ADVENTURE STARTS HERE</div><h2 className="reveal-up">READY PLAYER <em>ONE?</em></h2><p className="reveal-up">Be first in line when NebulaPlay opens its doors.</p><button className="primary-btn reveal-up" onClick={() => setShowWaitlist(true)}>Join the early access list <ArrowRight size={18}/></button><div className="cta-coordinate">18° 31' N &nbsp; 73° 51' E &nbsp; / &nbsp; THE CLOUD IS CLOSER THAN YOU THINK</div></section>

      <footer className="footer"><a className="brand" href="#top"><img className="brand-logo" src="/nebulaplay-mark.svg" alt="" /><span>NEBULA<span className="brand-accent">PLAY</span></span></a><span>© 2026 NEBULAPLAY. BUILT FOR THE NEXT LEVEL.</span><div><a href="#about">About</a><a href="#membership">Membership</a><a href="#top">Back to top ↑</a></div></footer>

      <AnimatePresence>{showWaitlist && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowWaitlist(false)}><motion.div className="waitlist-modal" initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.3 }} onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setShowWaitlist(false)} aria-label="Close"><X size={19}/></button><div className="eyebrow"><span/> EARLY ACCESS</div>{joined ? <><h3>YOU'RE<br/><em>ON THE LIST.</em></h3><p>Thanks for your interest. This demo has recorded your sign-up locally for this session.</p><button className="primary-btn" onClick={() => setShowWaitlist(false)}>Back to NebulaPlay <ArrowRight size={17}/></button></> : <><h3>GET IN<br/><em>BEFORE LAUNCH.</em></h3><p>Join the NebulaPlay early access list and be part of the next era of gaming.</p><form onSubmit={submitWaitlist}><label htmlFor="email">EMAIL ADDRESS</label><input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required/><button className="primary-btn" type="submit">Request early access <ArrowRight size={17}/></button></form><small className="modal-note">No spam. Just launch news and access updates.</small></>}</motion.div></motion.div>}</AnimatePresence>
    </main>
  )
}