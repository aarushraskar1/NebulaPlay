import { useMotionValue, useSpring, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Play } from 'lucide-react'

export default function GameCard({ game, index }) {
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22, mass: 0.7 })
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22, mass: 0.7 })

  function handlePointerMove(event) {
    if (event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    rawRotateY.set((x - 0.5) * 5)
    rawRotateX.set((0.5 - y) * 4)
  }

  function resetTilt() {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <motion.article
      className="game-card"
      style={{ rotateX, rotateY, transformPerspective: 1200, transformStyle: 'preserve-3d' }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <Link className="game-card-link" to={game.slug ? '/games/' + game.slug : '/games'}>
        <div className="game-art" style={{ backgroundImage: 'url(' + game.image + ')' }}>
          <div className="game-art-shade"/>
          <span className="game-tag">{game.tag}</span>
          <span className="quick-play" aria-hidden="true"><Play size={14} fill="currentColor"/></span>
          <div className="game-info">
            <div className="game-genre">{game.genre}</div>
            <h3>{game.title}</h3>
            <div className="game-meta"><span>{game.players}</span><span className="meta-dot"/> <span>{game.rating}</span><ArrowUpRight size={14}/></div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
