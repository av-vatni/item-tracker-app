import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

export async function fetchItems() {
  const { data } = await api.get('/items')
  return data
}

export async function createItem(payload) {
  const { data } = await api.post('/items', payload)
  return data
}

export async function updateItem(id, payload) {
  const { data } = await api.put(`/items/${id}`, payload)
  return data
}

export async function deleteItem(id) {
  await api.delete(`/items/${id}`)
}


