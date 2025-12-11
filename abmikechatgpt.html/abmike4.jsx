import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

export default function AddEventModal({ onClose, onSave, defaultData = {} }) {
  const [form, setForm] = useState({
    title: defaultData.title || '',
    description: defaultData.description || '',
    date: defaultData.date || new Date().toISOString().slice(0,10),
    type: defaultData.type || 'notable',
    isPublic: defaultData.isPublic ?? true,
    donateLink: defaultData.donateLink || ''
  })

  function submit(e) {
    e.preventDefault()
    const payload = { ...form, id: uuidv4(), createdAt: new Date().toISOString() }
    onSave(payload)
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4">
      <div className="bg-white rounded shadow p-4 w-full max-w-2xl">
        <h3 className="font-semibold">Add event</h3>
        <form onSubmit={submit} className="mt-2 grid gap-2">
          <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} placeholder="Title" className="border rounded px-2 py-1" />
          <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder="Description" className="border rounded px-2 py-1" />
          <div className="flex gap-2">
            <input type="date" value={form.date} onChange={e=>setForm({...form, date:e.target.value})} className="border rounded px-2 py-1"/>
            <select value={form.type} onChange={e=>setForm({...form, type:e.target.value})} className="border rounded px-2 py-1">
              <option value="holiday">Holiday</option>
              <option value="notable">Notable</option>
              <option value="donate">Donate</option>
              <option value="other">Other</option>
            </select>
          </div>
          {form.type === 'donate' && <input value={form.donateLink} onChange={e=>setForm({...form, donateLink:e.target.value})} placeholder="Donation link" className="border rounded px-2 py-1" />}
          <div className="flex gap-2 justify-end mt-2">
            <button type="button" onClick={onClose} className="px-3 py-2 border rounded">Cancel</button>
            <button className="px-3 py-2 bg-green-600 text-white rounded">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}
