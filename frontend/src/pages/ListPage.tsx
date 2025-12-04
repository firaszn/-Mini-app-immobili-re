import React, { useEffect, useState } from 'react'
import { listItems, deleteItem } from '../services/api'
import { Item, ItemListQuery } from '../types'
import ItemCard from '../components/ItemCard'

export default function ListPage() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [total, setTotal] = useState(0)
  const [query, setQuery] = useState<ItemListQuery>({ page: 1, limit: 8 })
  const [form, setForm] = useState({ city: '', minPrice: '', maxPrice: '', minSurface: '', maxSurface: '' })

  useEffect(() => {
    (async () => {
      try {
        setLoading(true)
        const data = await listItems(query)
        setItems(Array.isArray(data.items) ? data.items : [])
        setTotal(typeof data.total === 'number' ? data.total : 0)
      } catch (e: any) {
        setError(e?.message || 'Erreur de chargement')
        setItems([])
        setTotal(0)
      } finally {
        setLoading(false)
      }
    })()
  }, [query])

  function onApplyFilters(e: React.FormEvent) {
    e.preventDefault()
    setQuery(q => ({
      ...q,
      city: form.city || undefined,
      minPrice: form.minPrice ? Number(form.minPrice) : undefined,
      maxPrice: form.maxPrice ? Number(form.maxPrice) : undefined,
      minSurface: form.minSurface ? Number(form.minSurface) : undefined,
      maxSurface: form.maxSurface ? Number(form.maxSurface) : undefined,
      page: 1
    }))
  }

  async function onDelete(id: string) {
    try {
      await deleteItem(id)
      // refresh current page
      const data = await listItems(query)
      setItems(data.items)
      setTotal(data.total)
    } catch (e: any) {
      setError(e?.message || 'Erreur de suppression')
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / (query.limit || 10)))

  return (
    <>
      <form className="form filters-form" onSubmit={onApplyFilters}>
        <div className="filters-grid">
          <input placeholder="Ville" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} />
          <input type="number" placeholder="Prix min" value={form.minPrice} onChange={e => setForm(f => ({ ...f, minPrice: e.target.value }))} />
          <input type="number" placeholder="Prix max" value={form.maxPrice} onChange={e => setForm(f => ({ ...f, maxPrice: e.target.value }))} />
          <input type="number" placeholder="Surface min" value={form.minSurface} onChange={e => setForm(f => ({ ...f, minSurface: e.target.value }))} />
          <input type="number" placeholder="Surface max" value={form.maxSurface} onChange={e => setForm(f => ({ ...f, maxSurface: e.target.value }))} />
          <button className="ripple" type="submit">Filtrer</button>
        </div>
      </form>

      <div className="list-grid">
        {loading && <p>Chargement...</p>}
        {!loading && error && <p role="alert">{error}</p>}
        {!loading && !error && (
          (Array.isArray(items) && items.length > 0) ? (
            items.map(i => (
              <ItemCard key={i.id} item={i} onDelete={onDelete} />
            ))
          ) : (
            <p>Aucune annonce disponible.</p>
          )
        )}
      </div>

      <div className="pager-bar">
        <div>
          <button
            className="ripple"
            onClick={() => setQuery(q => ({ ...q, page: Math.max(1, (q.page || 1) - 1) }))}
            disabled={(query.page || 1) <= 1}
          >
            Précédent
          </button>
          <button
            className="ripple"
            onClick={() => setQuery(q => ({ ...q, page: Math.min(totalPages, (q.page || 1) + 1) }))}
            disabled={(query.page || 1) >= totalPages}
            style={{ marginLeft: 8 }}
          >
            Suivant
          </button>
        </div>
        <div className="pager-info">Page {(query.page || 1)} / {totalPages}</div>
        <div className="pager-limit">
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            Par page
            <select
              value={query.limit || 8}
              onChange={e => setQuery(q => ({ ...q, limit: Number(e.target.value), page: 1 }))}
            >
              <option value={6}>6</option>
              <option value={8}>8</option>
              <option value={12}>12</option>
            </select>
          </label>
        </div>
      </div>
    </>
  )
}
