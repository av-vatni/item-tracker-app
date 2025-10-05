import { useEffect, useMemo, useState } from 'react'
import { fetchItems, createItem, updateItem, deleteItem } from './api'

function Input({ label, value, onChange, placeholder }) {
  return (
    <label className="block text-sm font-medium text-gray-700">
      {label}
      <input
        className="mt-1 w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  )
}

function ItemRow({ item, onSave, onDelete }) {
  const [edit, setEdit] = useState(false)
  const [name, setName] = useState(item.name)
  const [description, setDescription] = useState(item.description)

  useEffect(() => {
    setName(item.name)
    setDescription(item.description)
  }, [item])

  const isDirty = useMemo(() => name !== item.name || description !== item.description, [name, description, item])

  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          {edit ? (
            <div className="grid gap-2">
              <Input label="Name" value={name} onChange={setName} placeholder="Item name" />
              <Input label="Description" value={description} onChange={setDescription} placeholder="Item description" />
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {edit ? (
            <>
              <button
                className="rounded bg-indigo-600 px-3 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
                disabled={!isDirty}
                onClick={() => onSave(item.id, { name, description }).then(() => setEdit(false))}
              >
                Save
              </button>
              <button className="rounded px-3 py-2 text-gray-700 hover:bg-gray-100" onClick={() => { setEdit(false); setName(item.name); setDescription(item.description); }}>Cancel</button>
            </>
          ) : (
            <>
              <button className="rounded px-3 py-2 text-gray-700 hover:bg-gray-100" onClick={() => setEdit(true)}>Edit</button>
              <button className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700" onClick={() => onDelete(item.id)}>Delete</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [newName, setNewName] = useState('')
  const [newDescription, setNewDescription] = useState('')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const data = await fetchItems()
      setItems(data)
    } catch (e) {
      setError(e?.response?.data?.error || e.message || 'Failed to load items')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  async function handleCreate() {
    if (!newName || !newDescription) return
    try {
      const created = await createItem({ name: newName, description: newDescription })
      setItems(prev => [created, ...prev])
      setNewName('')
      setNewDescription('')
    } catch (e) {
      alert(e?.response?.data?.error || e.message)
    }
  }

  async function handleSave(id, payload) {
    try {
      const updated = await updateItem(id, payload)
      setItems(prev => prev.map(i => i.id === id ? updated : i))
    } catch (e) {
      alert(e?.response?.data?.error || e.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this item?')) return
    try {
      await deleteItem(id)
      setItems(prev => prev.filter(i => i.id !== id))
    } catch (e) {
      alert(e?.response?.data?.error || e.message)
    }
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">AWS DynamoDB CRUD</h1>
        <p className="text-gray-600">Simple full-stack app with Express and React.</p>
      </header>

      <section className="mb-6 rounded-lg border bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-gray-900">Add New Item</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <Input label="Name" value={newName} onChange={setNewName} placeholder="Item name" />
          <Input label="Description" value={newDescription} onChange={setNewDescription} placeholder="Item description" />
        </div>
        <div className="mt-3">
          <button
            className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
            disabled={!newName || !newDescription}
            onClick={handleCreate}
          >
            Create
          </button>
        </div>
      </section>

      {loading ? (
        <div className="text-gray-600">Loading...</div>
      ) : error ? (
        <div className="rounded border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>
      ) : (
        <div className="grid gap-3">
          {items.length === 0 ? (
            <div className="text-gray-600">No items found</div>
          ) : (
            items.map(item => (
              <ItemRow key={item.id} item={item} onSave={handleSave} onDelete={handleDelete} />
            ))
          )}
        </div>
      )}
    </div>
  )
}


