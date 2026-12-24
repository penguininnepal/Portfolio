import { lazy, Suspense, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { categories, projects } from '../data/site'

const Scene = lazy(() => import('./WorkScene'))

export default function Hero({ dark = false, zeroGravity = false }) {
  const [active, setActive] = useState('featured')
  const navigate = useNavigate()
  const location = useLocation()

  const ringProjects = useMemo(() => {
    const base = projects.filter((p) => p.type === active)
    const source = base.length ? base : projects.filter((p) => p.type === 'featured')
    const loopLength = 18
    const step = source.length > 1
      ? Array.from({ length: source.length }, (_, i) => i).find((i) => i > 0 && i % source.length === i) || 1
      : 1
    let multiplier = step
    if (source.length > 1) {
      const gcd = (a, b) => b === 0 ? a : gcd(b, a % b)
      for (let i = source.length - 1; i >= 1; i -= 1) {
        if (gcd(i, source.length) === 1) {
          multiplier = i
          break
        }
      }
    }
    return Array.from({ length: loopLength }, (_, i) => {
      const item = source[(i * multiplier) % source.length]
      return {
        ...item,
        _key: `${active}-${i}-${item.slug || item.title}`,
      }
    })
  }, [active])

  return (
    <section id="work" className="hero-stage">
      <div className="hero-scene">
        <Suspense fallback={<div className="scene-fallback"><p className="label grey">Loading</p></div>}>
          <Scene
            projects={ringProjects}
            dark={dark}
            zeroGravity={zeroGravity}
            onSelectProject={(p) => navigate(`/projects/${p.slug}`, { state: { backgroundLocation: location } })}
          />
        </Suspense>
      </div>

      <div className="filters" aria-label="Work categories">
        <ul>
          {categories.map((cat) => {
            const isActive = active === cat.id
            const count = projects.filter((p) => p.type === cat.id).length
            return (
              <li key={cat.id}>
                <button
                  onClick={() => setActive(cat.id)}
                  aria-pressed={isActive}
                  data-cursor="View"
                  className={`filter-btn ${isActive ? 'is-active' : ''}`}
                >
                  <span className="filter-dot" aria-hidden="true" />
                  <span className="filter-label">{cat.label}</span>
                  <span className="filter-count">{String(count).padStart(2, '0')}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
