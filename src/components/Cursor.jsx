import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('')
  const [down, setDown] = useState(false)
  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const x = useSpring(mx, { stiffness: 700, damping: 40, mass: 0.2 })
  const y = useSpring(my, { stiffness: 700, damping: 40, mass: 0.2 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    setEnabled(true)
    const move = (e) => {
      mx.set(e.clientX)
      my.set(e.clientY)
      const t = e.target.closest('[data-cursor]')
      setLabel(t ? t.getAttribute('data-cursor') : '')
    }
    const md = () => setDown(true)
    const mu = () => setDown(false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', md)
    window.addEventListener('mouseup', mu)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', md)
      window.removeEventListener('mouseup', mu)
    }
  }, [mx, my])

  if (!enabled) return null

  return (
    <motion.div className="pointer-events-none fixed top-0 left-0 z-[120] mix-blend-difference" style={{ x, y }}>
      <motion.div
        className="relative -left-[3px] -top-[3px] bg-white"
        animate={{ width: down ? 10 : 6, height: down ? 10 : 6, opacity: 1 }}
        transition={{ duration: 0.15 }}
      />
      {label && (
        <span className="absolute left-4 top-3 whitespace-nowrap text-[9px] uppercase tracking-[0.34px] text-white">
          {label}
        </span>
      )}
    </motion.div>
  )
}
