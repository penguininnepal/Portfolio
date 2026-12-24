import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import BrandsRail from './components/BrandsRail'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ClientsPage from './pages/ClientsPage'
import ContactPage from './pages/ContactPage'
import ProjectPage from './pages/ProjectPage'
import { useAssetPreload } from './hooks/useAssetPreload'

export default function App() {
  const [showLoader, setShowLoader] = useState(true)
  const { progress, ready } = useAssetPreload()
  const [zeroGravity, setZeroGravity] = useState(false)
  const [sound, setSound] = useState(false)
  const audioRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state
  const backgroundLocation = state && state.backgroundLocation

  useEffect(() => {
    document.body.classList.toggle('dark-world', zeroGravity)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', zeroGravity ? '#050505' : '#ffffff')
  }, [zeroGravity])

  useEffect(() => {
    const path = location.pathname
    document.body.classList.toggle('on-about', path === '/about' || path === '/clients')
    document.body.classList.toggle('on-pink', path === '/contact')
    document.body.classList.toggle('has-overlay', path !== '/')
  }, [location.pathname])

  const closeOverlay = useCallback(() => {
    if (backgroundLocation) navigate(-1)
    else navigate('/')
  }, [backgroundLocation, navigate])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && location.pathname !== '/') closeOverlay()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [location.pathname, closeOverlay])

  useEffect(() => () => {
    if (audioRef.current) {
      audioRef.current.oscillators.forEach((oscillator) => oscillator.stop())
      audioRef.current.context.close()
    }
  }, [])

  const toggleSound = () => {
    if (sound) {
      if (audioRef.current) {
        const { context, gain, oscillators } = audioRef.current
        gain.gain.cancelScheduledValues(context.currentTime)
        gain.gain.setValueAtTime(gain.gain.value, context.currentTime)
        gain.gain.linearRampToValueAtTime(0, context.currentTime + 0.12)
        window.setTimeout(() => {
          oscillators.forEach((oscillator) => oscillator.stop())
          context.close()
        }, 140)
        audioRef.current = null
      }
      setSound(false)
      return
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext
    if (!AudioContext) return
    const context = new AudioContext()
    const gain = context.createGain()
    const filter = context.createBiquadFilter()
    gain.gain.setValueAtTime(0.0001, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.018, context.currentTime + 0.8)
    filter.type = 'lowpass'
    filter.frequency.value = 420
    filter.Q.value = 0.7
    gain.connect(filter)
    filter.connect(context.destination)
    const oscillators = [55, 82.5].map((frequency, index) => {
      const oscillator = context.createOscillator()
      oscillator.type = index === 0 ? 'sine' : 'triangle'
      oscillator.frequency.value = frequency
      oscillator.detune.value = index === 0 ? -4 : 5
      oscillator.connect(gain)
      oscillator.start()
      return oscillator
    })
    audioRef.current = { context, gain, oscillators }
    setSound(true)
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-bg text-fg">
      <AnimatePresence>
        {showLoader && <Loader progress={progress} ready={ready} onExitComplete={() => setShowLoader(false)} />}
      </AnimatePresence>
      <Cursor />
      <div className="edge-blur edge-top" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div className="edge-blur edge-bottom" aria-hidden="true"><i /><i /><i /><i /><i /></div>

      <Navbar
        onOpenAbout={() => navigate('/about', { state: { backgroundLocation: location } })}
        onOpenContact={() => navigate('/contact', { state: { backgroundLocation: location } })}
        onOpenClients={() => navigate('/clients', { state: { backgroundLocation: location } })}
        onHome={() => navigate('/')}
        activePath={location.pathname}
        sound={sound}
        onToggleSound={toggleSound}
      />

      <BrandsRail />
      <Routes location={backgroundLocation || location}>
        <Route path="/" element={<Home dark={zeroGravity} zeroGravity={zeroGravity} />} />
        <Route path="/about" element={<Home dark={zeroGravity} zeroGravity={zeroGravity} />} />
        <Route path="/clients" element={<Home dark={zeroGravity} zeroGravity={zeroGravity} />} />
        <Route path="/contact" element={<Home dark={zeroGravity} zeroGravity={zeroGravity} />} />
        <Route path="/projects/:slug" element={<Home dark={zeroGravity} zeroGravity={zeroGravity} />} />
      </Routes>

      <Footer dark={zeroGravity} onToggleDark={() => setZeroGravity((active) => !active)} />

      <AnimatePresence>
        {location.pathname === '/about' && <AboutPage key="about" onClose={closeOverlay} />}
        {location.pathname === '/clients' && <ClientsPage key="clients" onClose={closeOverlay} />}
        {location.pathname === '/contact' && <ContactPage key="contact" onClose={closeOverlay} />}
        {location.pathname.startsWith('/projects/') && <ProjectPage key={location.pathname} onClose={closeOverlay} />}
      </AnimatePresence>
    </div>
  )
}
