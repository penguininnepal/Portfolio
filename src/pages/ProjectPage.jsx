import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { projects } from '../data/site'

export default function ProjectPage({ onClose }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index] || null

  const go = (dir) => {
    if (!projects.length) return
    const next = (index + dir + projects.length) % projects.length
    navigate(`/projects/${projects[next].slug}`, { replace: true, state: { backgroundLocation: { pathname: '/' } } })
  }

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      const direction = event.key === 'ArrowLeft' ? -1 : 1
      const next = (index + direction + projects.length) % projects.length
      navigate(`/projects/${projects[next].slug}`, { replace: true, state: { backgroundLocation: { pathname: '/' } } })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [index, navigate])

  if (!project) {
    return (
      <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-bg text-fg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div className="text-center">
          <p className="label text-grey mb-4">Project not found</p>
          <button className="small underline underline-offset-4" onClick={onClose}>Close</button>
        </div>
      </motion.div>
    )
  }

  const gallery = project.images?.length ? project.images : (project.image ? [project.image] : [])

  return (
    <motion.div className="fixed inset-0 z-[70] overflow-y-auto bg-[rgba(245,245,245,0.86)] text-black backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="mx-auto max-w-[1600px] px-[var(--pad)] pt-[calc(var(--pad)+76px)] pb-[calc(var(--pad)+40px)]">
        <div className="mb-8 flex items-start justify-between gap-6">
          <button onClick={onClose} className="small underline underline-offset-4 hover:text-[#ff295e]" data-cursor="Close">Close</button>
          <div className="flex items-center gap-5 small">
            <button onClick={() => go(-1)} className="hover:text-[#ff295e]" data-cursor="Prev">Previous</button>
            <button onClick={() => go(1)} className="hover:text-[#ff295e]" data-cursor="Next">Next</button>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.45fr] lg:gap-16">
          <div>
            <p className="label text-black/50">{project.client} / {project.year}</p>
            <h1 className="mt-5 font-display text-[clamp(40px,6.5vw,100px)] font-bold leading-[0.86] tracking-[-0.04em]">{project.title}</h1>
            <div className="mt-8 space-y-3 text-[11px] tracking-[0.02em]">
              <div className="grid grid-cols-[110px_1fr] gap-4 border-t border-black/15 pt-3"><span className="label text-black/50">Type</span><span className="normal-case" style={{ fontFamily: 'var(--font-mono)' }}>{project.category}</span></div>
              <div className="grid grid-cols-[110px_1fr] gap-4 border-t border-black/15 pt-3"><span className="label text-black/50">Year</span><span className="normal-case" style={{ fontFamily: 'var(--font-mono)' }}>{project.year}</span></div>
              {project.role && <div className="grid grid-cols-[110px_1fr] gap-4 border-t border-b border-black/15 py-3"><span className="label text-black/50">Role</span><span className="normal-case" style={{ fontFamily: 'var(--font-mono)' }}>{project.role}</span></div>}
            </div>
            <p className="mt-8 max-w-md text-[12px] leading-[1.8] normal-case tracking-[0.01em] text-black/70" style={{ fontFamily: 'var(--font-mono)' }}>{project.description}</p>
            <a href={project.href} target="_blank" rel="noopener noreferrer" data-cursor="Open" className="mt-8 inline-flex items-center gap-3 small underline underline-offset-4 hover:text-[#ff295e]">Open project</a>
          </div>

          <div className="space-y-5">
            {gallery.length ? gallery.map((src, i) => (
              <div key={`${project.slug}-${i}`} className="overflow-hidden bg-[#e8e8e8]">
                <img src={src} alt={`${project.title} ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" className="block h-auto w-full" style={{ aspectRatio: 'auto' }} />
              </div>
            )) : (
              <div className="overflow-hidden bg-[#e8e8e8]">
                <div className="grid aspect-[16/10] place-items-center bg-[#111] text-white">
                  <div className="text-center px-8">
                    <p className="label text-white/50 mb-3">{project.category}</p>
                    <p className="font-display text-[clamp(28px,4vw,56px)] font-bold tracking-[-0.03em]">{project.title}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
