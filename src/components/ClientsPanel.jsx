import { motion } from 'framer-motion'
import { clients } from '../data/site'

export default function ClientsPanel({ onClose }) {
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
          <p className="label text-black/50">Clients</p>
          <button onClick={onClose} className="small underline underline-offset-4 hover:text-[#ff295e]" data-cursor="Close">Close</button>
        </div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            exit={{ y: '-110%' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(52px,10vw,170px)] font-bold leading-[0.82] tracking-[-0.04em]"
          >
            CLIENTS<span className="text-[#ff295e]">.</span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-10 max-w-md text-[12px] leading-[1.8] normal-case tracking-[0.01em] text-black/65"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Brands, teams, and people I&apos;ve worked with across design and development.
        </motion.p>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-0 border-t border-black/15 sm:grid-cols-3 lg:grid-cols-4">
          {clients.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.03, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-black/15 py-5 pr-4"
            >
              <p className="font-display text-[14px] font-bold tracking-[0.01em] sm:text-[16px]">{name}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex items-end justify-between gap-6">
          <p className="label text-black/45">{String(clients.length).padStart(2, '0')} Collaborations</p>
          <p className="text-[11px] normal-case tracking-[0.01em] text-black/55" style={{ fontFamily: 'var(--font-mono)' }}>
            Your name could be here.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
