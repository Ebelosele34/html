import React from 'react'

export default function EventList({ events = [], onDelete }) {
  if (!events.length) return <div className="p-4 bg-gray-50 rounded">{'No events found.'}</div>

  return (
    <div className="grid gap-3">
      {events.map(ev => (
        <article key={ev.id} className="p-3 border rounded bg-white flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3">
              <strong>{ev.title}</strong>
              <span className="text-xs px-2 py-1 rounded bg-gray-100">{ev.type}</span>
            </div>
            <div className="text-sm opacity-80">{ev.description}</div>
            <div className="text-xs opacity-60 mt-1">{new Date(ev.createdAt).toLocaleString()}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div>{new Date(ev.date).toLocaleDateString()}</div>
            <div className="flex gap-2">
              <button onClick={() => navigator.clipboard.writeText(JSON.stringify(ev))} className="px-2 py-1 border rounded text-sm">Copy</button>
              <button onClick={() => onDelete(ev.id)} className="px-2 py-1 border rounded text-sm text-red-600">Delete</button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
