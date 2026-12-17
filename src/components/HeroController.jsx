import { motion } from 'motion/react'
import { Gamepad2, Zap } from 'lucide-react'

export default function HeroController() {
  return (
    <div className="controller-scene" aria-label="Floating 3D gaming controller">
      <div className="controller-aura" />
      <div className="portal-ring portal-ring-one" />
      <div className="portal-ring portal-ring-two" />
      <div className="controller-particles" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37 + 9) % 100}%`, top: `${(i * 53 + 8) % 100}%` }} />
        ))}
      </div>
      <div className="controller-platform">
        <div className="platform-top" />
        <div className="platform-side" />
        <div className="platform-light" />
      </div>
      <motion.div
        className="hero-controller"
        animate={{ y: [0, -13, 0], rotateZ: [-2.5, -1, -2.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="controller-model">
          <div className="controller-shell">
            <div className="controller-gloss" />
            <div className="controller-shoulder controller-shoulder-left" />
            <div className="controller-shoulder controller-shoulder-right" />
            <div className="controller-dpad"><i /><i /><i /><i /></div>
            <div className="controller-stick controller-stick-left"><span /></div>
            <div className="controller-stick controller-stick-right"><span /></div>
            <div className="controller-touchpad"><span>NP</span><i /></div>
            <div className="controller-face-buttons"><i>△</i><i>○</i><i>×</i><i>□</i></div>
            <div className="controller-led" />
            <div className="controller-grip controller-grip-left" />
            <div className="controller-grip controller-grip-right" />
          </div>
          <div className="controller-underlight" />
        </div>
      </motion.div>
      <div className="controller-hud hud-left">
        <span className="hud-icon"><Gamepad2 size={15} /></span>
        <span><b>NEURAL INPUT</b><small>Response: instant</small></span>
        <i className="hud-live" />
      </div>
      <div className="controller-hud hud-right">
        <span className="hud-icon"><Zap size={15} /></span>
        <span><b>CLOUD POWER</b><small>Ready to launch</small></span>
      </div>
      <div className="controller-coordinate">NP / CORE-01 <span>•</span> 3D INTERFACE</div>
    </div>
  )
}