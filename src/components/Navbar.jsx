import { useEffect, useState } from 'react'
import { clocks, site } from '../data/site'

function useClock(tz) {
  const [time, setTime] = useState('--:--')
  useEffect(() => {
    const fmt = () => {
      try {
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: tz,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).formatToParts(new Date())
        const h = parts.find((p) => p.type === 'hour')?.value ?? '--'
        const m = parts.find((p) => p.type === 'minute')?.value ?? '--'
        setTime(`${h}:${m}`)
      } catch {
        setTime('--:--')
      }
    }
    fmt()
    const id = setInterval(fmt, 1000 * 15)
    return () => clearInterval(id)
  }, [tz])
  return time
}

function Clock({ label, tz }) {
  const time = useClock(tz)
  return (
    <p className="clock">
      <span className="grey">{label}</span>
      <span>{time}</span>
    </p>
  )
}

export default function Navbar({ onOpenAbout, onOpenContact, onOpenClients, activePath, onHome, sound, onToggleSound }) {
  const isActive = (path) => activePath === path
  const linkClass = (path) => `nav-link ${isActive(path) ? 'is-active' : ''}`

  return (
    <header className="nav">
      <div className="nav-left">
        <button onClick={onHome} aria-label="Home" className="logo-mark" data-cursor="Home">
          <span className="logo-glyph">{site.shortName}</span>
          <span className="logo-dot" aria-hidden="true" />
        </button>
        <div className="clocks">
          {clocks.map((c) => <Clock key={c.tz} {...c} />)}
        </div>
      </div>

      <div className="nav-right">
        <nav className="links" aria-label="Navigation">
          <button onClick={onHome} className={linkClass('/')}>Works</button>
          <button onClick={onOpenAbout} className={linkClass('/about')}>About</button>
          <button onClick={onOpenClients} className={linkClass('/clients')}>Clients</button>
          <button onClick={onOpenContact} className={linkClass('/contact')}>Contact</button>
        </nav>
        <button onClick={onToggleSound} className="sound" aria-pressed={sound} aria-label={sound ? 'Turn sound off' : 'Turn sound on'} data-cursor="Sound">
          <span className="sound-label">{sound ? 'Sound on' : 'Sound off'}</span>
          <span className="chip" aria-hidden="true">
            {[4, 10, 6, 14, 8].map((h, i) => (
              <span key={i} className="chip-bar" style={{ height: sound ? `${h}px` : '2px', opacity: sound ? 1 : 0.45 }} />
            ))}
          </span>
        </button>
      </div>
    </header>
  )
}

