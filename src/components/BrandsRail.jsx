import { clients } from '../data/site'

export default function BrandsRail() {
  const items = clients.slice(0, 4)
  return (
    <aside className="brands-rail" aria-label="Selected clients">
      <p className="label grey">My clients include</p>
      <ul className="brand-list">
        {items.map((name) => (
          <li key={name} className="brand-pill">
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
