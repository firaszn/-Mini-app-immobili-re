// Adding Vite environment types for proper type recognition
/// <reference types="vite/client" />

import { Item, ItemListQuery, ItemListResponse } from '../types'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

export async function listItems(query: ItemListQuery = {}): Promise<ItemListResponse> {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') params.append(k, String(v))
  })
  const url = `${API_BASE}/items${params.toString() ? `?${params.toString()}` : ''}`
  const res = await fetch(url)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `HTTP ${res.status}`)
  }
  const data = await res.json().catch(() => ({} as any))
  console.debug('listItems fetch', url, { status: res.status, ok: res.ok, data })
  if (!data || !Array.isArray(data.items) || typeof data.total !== 'number') {
    throw new Error('Invalid response format')
  }
  return data as ItemListResponse
}

export async function getItem(id: string): Promise<Item> {
  const res = await fetch(`${API_BASE}/items/${id}`)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `HTTP ${res.status}`)
  }
  return res.json()
}

export async function createItem(payload: Omit<Item, 'id'>): Promise<Item> {
  const res = await fetch(`${API_BASE}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `HTTP ${res.status}`)
  }
  return res.json()
}

export async function updateItem(id: string, payload: Partial<Omit<Item, 'id'>>): Promise<Item> {
  const res = await fetch(`${API_BASE}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `HTTP ${res.status}`)
  }
  return res.json()
}

export async function deleteItem(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/items/${id}`, { method: 'DELETE' })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `HTTP ${res.status}`)
  }
}
