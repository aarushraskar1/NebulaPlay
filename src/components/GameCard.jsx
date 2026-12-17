import { motion } from 'motion/react'
import { ArrowUpRight, Play } from 'lucide-react'

export default function GameCard({ game, index }) {
  return (
    <motion.article
      className="game-card"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -9, transition: { duration: 0.25 } }}
    >
      <div className="game-art" style={{ backgroundImage: `url(${game.image})` }}>
        <div className="game-art-shade" />
        <span className="game-tag">{game.tag}</span>
        <motion.button className="quick-play" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }} aria-label={`Play ${game.title}`}>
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