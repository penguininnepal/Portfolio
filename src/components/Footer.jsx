export default function Footer({ dark, onToggleDark, hint = 'Scroll to discover' }) {
  return (
    <footer className="foot">
      <p className="copyright grey"><span className="foot-year">2026</span> &copy; PRAJJWALRANA</p>
      <div className="scroll-hint" aria-hidden="true">
        <p className="grey">{hint}</p>
      </div>
      <div className="worlds">
        <div className="theme">
          <span className="grey">Zero gravity</span>
          <button
            className={`switch ${dark ? 'is-on' : ''}`}
            role="switch"
            aria-checked={dark}
            aria-label="Toggle zero gravity mode"
            onClick={onToggleDark}
            data-cursor="Toggle"
          >
            <i />
          </button>
        </div>
      </div>
    </footer>
  )
}
