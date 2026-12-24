import { motion } from 'framer-motion'
import { site } from '../data/site'

const socials = site.socials

export default function ContactPanel({ onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] bg-[#ff295e] text-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex h-full flex-col justify-between overflow-y-auto px-[var(--pad)] pb-[calc(var(--pad)+40px)] pt-[calc(var(--pad)+72px)]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          <div>
            <p className="label mb-6 text-black/60">Contact</p>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                exit={{ y: '-110%' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(40px,7vw,110px)] font-bold leading-[0.88] tracking-[-0.03em]"
              >
                LET&apos;S
                <br />
                WORK
                <br />
                TOGETHER
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-8 max-w-sm text-[11px] leading-[1.7] tracking-[0.02em] normal-case text-black/70"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Got a project, a role, or just want to say hi? I&apos;m always open to new ideas and collaborations.
            </motion.p>
          </div>

          <div className="flex flex-col justify-end">
            <ul className="divide-y divide-black/20">
              {socials.map((s, i) => (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    data-cursor="Open"
                    className="group flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-white"
                  >
                    <span className="label text-black/55 group-hover:text-white/70">{s.label}</span>
                    <span className="text-[11px] tracking-[0.02em] normal-case sm:text-[13px]" style={{ fontFamily: 'var(--font-mono)' }}>
                      {s.value}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex items-end justify-between">
          <p className="label text-black/50">Kathmandu, Nepal / Worldwide</p>
          <button onClick={onClose} className="small underline underline-offset-4 hover:text-white transition-colors" data-cursor="Close">
            Close
          </button>
        </div>
      </div>
    </motion.div>
  )
}
