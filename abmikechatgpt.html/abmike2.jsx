import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { DEFAULT_TRANSLATIONS } from './i18n'
import EventList from './components/EventList'
import AddEventModal from './components/AddEventModal'
import AlertsSidebar from './components/AlertsSidebar'

const API = '/api' // proxied to backend in vite config

export default function App() {
  const [lang, setLang] = useState('en')
  const t = (k) => {
    const parts = k.split('.')
    let value = DEFAULT_TRANSLATIONS[lang]
    for (const p of parts) {
      value = value?.[p]
      if (value === undefined) return k
    }
    return value
  }

  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [filter, setFilter] = useState('')

  async function fetchEvents() {
    setLoading(true)
    try {
      const res = await axios.get(API + '/events')
      setEvents(res.data || [])
    } catch (err) {
      console.error(err)
      alert('Failed to fetch events from server')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
    // poll every 30s to keep history fresh (simple)
    const id = setInterval(fetchEvents, 30000)
    return () => clearInterval(id)
  }, [])

  async function handleAdd(event) {
    try {
      await axios.post(API + '/events', event)
      fetchEvents()
      setShowAdd(false)
    } catch (err) {
      console.error(err)
      alert('Failed to add event')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this event?')) return
    try {
      await axios.delete(API + '/events/' + id)
      fetchEvents()
    } catch (err) {
      console.error(err)
      alert('Failed to delete event')
    }
  }

  async function handleExport() {
    try {
      const res = await axios.get(API + '/export', { responseType: 'blob' })
      const url = window.URL.createObjectURL(res.data)
      const a = document.createElement('a')
      a.href = url; a.download = 'abmikechatgpt_export.json'; a.click()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      alert('Export failed')
    }
  }

  const filtered = events.filter(ev => (ev.title + ' ' + ev.description + ' ' + ev.type).toLowerCase().includes(filter.toLowerCase()))

  return (
    <div className="app-shell">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
        <main className="md:col-span-3 card">
          <header className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold">{t('appTitle')}</h1>
              <p className="text-sm opacity-80">{t('description')}</p>
            </div>
            <div className="flex gap-2">
              <select value={lang} onChange={(e) => setLang(e.target.value)} className="px-2 py-1 border rounded">
                <option value="en">en</option>
              </select>
              <button onClick={() => setShowAdd(true)} className="px-3 py-2 bg-red-600 text-white rounded">{t('addEvent')}</button>
            </div>
          </header>

          <div className="mt-4 flex justify-between items-center gap-4">
            <input value={filter} onChange={(e)=>setFilter(e.target.value)} placeholder={t('searchPlaceholder')} className="border rounded px-3 py-2 w-full md:w-96"/>
            <div className="flex gap-2">
              <button onClick={handleExport} className="px-3 py-2 border rounded">{t('exportJSON')}</button>
            </div>
          </div>

          <section className="mt-4">
            {loading ? <div>Loading...</div> : <EventList events={filtered} onDelete={handleDelete} />}
          </section>
        </main>

        <aside className="card">
          <AlertsSidebar onQuickAdd={(partial) => { setShowAdd(true); /* pass partial via modal props */ }} />
          <div className="mt-4">
            <small className="opacity-80">Shared history is served by the backend. For production use, configure HTTPS and auth.</small>
          </div>
        </aside>
      </div>

      {showAdd && <AddEventModal onClose={()=>setShowAdd(false)} onSave={handleAdd} />}
    </div>
  )
}
