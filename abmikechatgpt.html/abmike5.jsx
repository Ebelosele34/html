import React from 'react'

export default function AlertsSidebar({ onQuickAdd }) {
  return (
    <div>
      <h4 className="font-semibold">Quick Alerts</h4>
      <p className="text-sm opacity-80">Create quick alerts for holidays, notable events or donations</p>
      <div className="mt-3 flex flex-col gap-2">
        <button onClick={() => onQuickAdd({ type: 'holiday' })} className="px-3 py-2 border rounded">Holiday</button>
        <button onClick={() => onQuickAdd({ type: 'notable' })} className="px-3 py-2 border rounded">Notable</button>
        <button onClick={() => onQuickAdd({ type: 'donate' })} className="px-3 py-2 border rounded bg-yellow-50">Donate</button>
      </div>
    </div>
  )
}
