import { useMotionValue, useSpring, motion } from 'motion/react'
import { ArrowUpRight, Play } from 'lucide-react'

export default function GameCard({ game, index }) {
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 190, damping: 18, mass: 0.6 })
  const rotateY = useSpring(rawRotateY, { stiffness: 190, damping: 18, mass: 0.6 })

  function handlePointerMove(event) {
    if (event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    rawRotateY.set((x - 0.5) * 15)
    rawRotateX.set((0.5 - y) * 13)
    event.currentTarget.style.setProperty('--shine-x', `${x * 100}%`)
    event.currentTarget.style.setProperty('--shine-y', `${y * 100}%`)
  }

  function resetTilt() {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <motion.article
      className="game-card"
      style={{ rotateX, rotateY, transformPerspective: 1100, transformStyle: 'preserve-3d' }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.025, transition: { duration: 0.22 } }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="game-art" style={{ backgroundImage: `url(${game.image})` }}>
        <div className="game-art-shade" />
        <div className="game-card-shine" />
        <span className="game-tag">{game.tag}</span>
        <motion.button className="quick-play" whileHover={{ scale: 1.12, rotate: 8 }} whileTap={{ scale: 0.92 }} aria-label={`Play ${game.title}`}>
          <Play size={17} fill="currentColor" />
        </motion.button>
        <div className="game-info">
          <div className="game-genre">{game.genre}</div>
          <h3>{game.title}</h3>
          <div className="game-meta"><span>{game.players}</span><span className="meta-dot" /> <span>{game.rating}</span><ArrowUpRight size={15} /></div>
        </div>
      </div>
    </motion.article>
  )
}
