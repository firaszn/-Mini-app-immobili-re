import React from 'react'
import { Item } from '../types'
import { Link } from 'react-router-dom'

function fmtPrice(n?: number) {
  if (!n && n !== 0) return ''
  return new Intl.NumberFormat('fr-FR').format(n) + ' €'
}

export default function ItemCard({ item, onDelete }: { item: Item; onDelete?: (id: string) => void }) {
  return (
    <div className="card tilt" tabIndex={0} aria-label={item.title}>
      <div className="card-accent" aria-hidden></div>

      <div className="card-media" role="img" aria-label={item.title}>
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const t = e.currentTarget as HTMLImageElement
              if (!t.dataset.fallback) {
                t.dataset.fallback = '1'
                t.src = `https://picsum.photos/seed/${item.id}/600/400`
              }
            }}
          />
        ) : (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 7a4 4 0 014-4h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        )}
        <div className="price-tag" aria-hidden>{fmtPrice(item.price)}</div>
      </div>

      <h3>{item.title}</h3>
      <p className="muted">{item.city}</p>

      <div className="price-row">
        <div className="card-surface muted">{item.surface ? `${item.surface} m²` : ''}</div>
        <div className="price-right" aria-hidden>
          {/* kept for layout parity */}
        </div>
      </div>

      <div className="card-actions">
        <Link className="ripple btn" to={`/items/${item.id}`}>Voir</Link>
        <Link className="ripple btn-secondary" to={`/items/${item.id}/edit`}>Modifier</Link>
        {onDelete && (
          <button
            className="ripple btn-danger"
            onClick={() => {
              if (confirm('Supprimer cette annonce ?')) onDelete(item.id)
            }}
          >
            Supprimer
          </button>
        )}
      </div>
    </div>
  )
}
