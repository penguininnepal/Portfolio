import { motion } from 'framer-motion'
import { about, education, experience, services, stack } from '../data/site'

function Row({ role, place, time }) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-black/15 py-3 sm:grid-cols-[1.2fr_1fr_auto]">
      <p className="text-[11px] normal-case tracking-[0.01em]" style={{ fontFamily: 'var(--font-mono)' }}>{role}</p>
      <p className="text-[11px] normal-case tracking-[0.01em] text-black/60" style={{ fontFamily: 'var(--font-mono)' }}>{place}</p>
      <p className="label col-span-2 text-black/50 sm:col-span-1 sm:text-right">{time}</p>
    </div>
  )
}

export default function AboutPanel({ onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] overflow-y-auto bg-[#f5f5f5] text-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="mx-auto min-h-full max-w-[1600px] px-[var(--pad)] pb-[calc(var(--pad)+60px)] pt-[calc(var(--pad)+80px)]">
        <div className="mb-10 flex items-start justify-between">
          <p className="label text-black/50">About</p>
          <button onClick={onClose} className="small underline underline-offset-4 hover:text-[#ff295e]" data-cursor="Close">Close</button>
        </div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            exit={{ y: '-110%' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(52px,11vw,190px)] font-bold leading-[0.82] tracking-[-0.04em]"
          >
            ABOUT<span className="text-[#ff295e]">.</span>
          </motion.h2>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="big max-w-xl normal-case leading-[1.25] tracking-[-0.01em]" style={{ fontFamily: 'var(--font-mono)' }}>
              {about.lead}
            </p>
            <div className="mt-8 max-w-lg space-y-5 text-[12px] leading-[1.8] normal-case tracking-[0.01em] text-black/70" style={{ fontFamily: 'var(--font-mono)' }}>
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            <div className="mt-12">
              <p className="label mb-4 text-black/50">Services</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {services.map((s) => (
                  <span key={s} className="text-[11px] normal-case tracking-[0.01em]" style={{ fontFamily: 'var(--font-mono)' }}>{s}</span>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <p className="label mb-4 text-black/50">Stack</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {stack.map((s) => (
                  <span key={s} className="text-[11px] normal-case tracking-[0.01em] text-black/65" style={{ fontFamily: 'var(--font-mono)' }}>{s}</span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            <div>
              <p className="label mb-3 text-black/50">Experience</p>
              <div className="border-t border-black/15">
                {experience.map((e) => <Row key={e.role} {...e} />)}
              </div>
            </div>
            <div>
              <p className="label mb-3 text-black/50">Education</p>
              <div className="border-t border-black/15">
                {education.map((e) => <Row key={e.role} {...e} />)}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
