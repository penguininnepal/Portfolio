import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.76, 0, 0.24, 1]
const REVEAL = [0.16, 1, 0.3, 1]

export default function Loader({ progress = 0, ready = false, onExitComplete }) {
  const reduceMotion = useReducedMotion()
  const [introDone, setIntroDone] = useState(() => Boolean(reduceMotion))
  const exitRequested = useRef(false)
  const displayProgress = Math.max(0, Math.min(100, Math.round(progress)))

  useEffect(() => {
    if (reduceMotion) {
      setIntroDone(true)
      return
    }
    const t = window.setTimeout(() => setIntroDone(true), 900)
    return () => window.clearTimeout(t)
  }, [reduceMotion])

  useEffect(() => {
    if (!ready || !introDone || exitRequested.current) return
    exitRequested.current = true
    onExitComplete?.()
  }, [ready, introDone, onExitComplete])

  return (
    <motion.div
      className="loader-screen"
      initial={{ y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { y: '-100%' }}
      transition={reduceMotion ? { duration: 0.25, ease: 'easeOut' } : { duration: 0.95, ease: EASE }}
      aria-label="Loading"
      role="status"
    >
      <div className="loader-inner">
        <div className="loader-mark-wrap" aria-hidden="true">
          <div className="loader-logo">
            <div className="loader-word-mask">
              <motion.div
                className="loader-word"
                initial={reduceMotion ? false : { y: '115%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: reduceMotion ? 0 : 0.1, ease: REVEAL }}
              >
                <span className="loader-char">P</span>
                <span className="loader-char loader-char-r">R</span>
                <span className="loader-dot" />
              </motion.div>
            </div>
            <motion.div
              className="loader-rule"
              initial={reduceMotion ? false : { scaleX: 0, opacity: 0.5 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: reduceMotion ? 0 : 0.45, ease: REVEAL }}
            />
          </div>
        </div>

        <div className="loader-foot">
          <motion.p
            className="loader-name"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.35, ease: REVEAL }}
          >
            Prajjwal Rana
          </motion.p>
          <div className="loader-progress">
            <div className="loader-track" aria-hidden="true">
              <motion.span
                className="loader-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: displayProgress / 100 }}
                transition={{ duration: reduceMotion ? 0.12 : 0.3, ease: 'easeOut' }}
              />
            </div>
            <span className="loader-percent">{displayProgress}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
