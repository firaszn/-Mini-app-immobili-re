import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getItem, deleteItem } from '../services/api'
import { Item } from '../types'

export default function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [item, setItem] = useState<Item | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    (async () => {
      try {
        setLoading(true)
        const it = await getItem(id)
        setItem(it)
      } catch (e: any) {
        setError(e?.message || 'Erreur de chargement')
      } finally {
        setLoading(false)
      }
    })()
  }, [id])

  if (loading) return <div>Chargement...</div>
  if (error) return <div role="alert">{error}</div>
  if (!item) return <div>Aucune donnée.</div>

  return (
    <div className="detail">
      <h2>{item.title}</h2>
      <p>Ville: {item.city}</p>
      <p>Prix: {item.price} €</p>
      <p>Surface: {item.surface ?? '—'} m²</p>
      <Link to="/">Retour</Link>
      <button
        className="ripple"
        style={{ marginLeft: 12 }}
        onClick={async () => {
          if (!id) return
          if (confirm('Supprimer cette annonce ?')) {
            try {
              await deleteItem(id)
              navigate('/')
            } catch (e) {
              alert('Erreur lors de la suppression')
            }
          }
        }}
      >
        Supprimer
      </button>
    </div>
  )
}
