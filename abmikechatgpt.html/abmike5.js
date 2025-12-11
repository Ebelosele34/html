const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const { nanoid } = require('nanoid')
const fs = require('fs')
const path = require('path')

const app = express()
app.use(cors())
app.use(bodyParser.json())

const DATA_FILE = path.join(__dirname, 'events.json')

// Helper: load & persist events (simple file-backed store)
function loadEvents() {
  try {
    if (!fs.existsSync(DATA_FILE)) return sampleEvents()
    const raw = fs.readFileSync(DATA_FILE, 'utf8')
    return JSON.parse(raw)
  } catch (err) {
    console.error('Failed to load events', err)
    return sampleEvents()
  }
}
function saveEvents(events) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(events, null, 2))
}

function sampleEvents() {
  const now = new Date().toISOString()
  return [
    { id: 'evt-1', title: 'New Year Holiday', description: "Public holiday: New Year's Day", date: now.slice(0,10), type: 'holiday', isPublic: true, createdAt: now },
    { id: 'evt-2', title: 'EDOSEMA Flood Drill', description: 'State-wide drill', date: now.slice(0,10), type: 'notable', isPublic: true, createdAt: now }
  ]
}

// GET /api/events
app.get('/api/events', (req, res) => {
  const events = loadEvents()
  // public-only filtering can be applied here if needed
  res.json(events.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)))
})

// POST /api/events
app.post('/api/events', (req, res) => {
  const body = req.body
  const events = loadEvents()
  const newEvent = {
    id: body.id || nanoid(),
    title: body.title || '(no title)',
    description: body.description || '',
    date: body.date || (new Date().toISOString().slice(0,10)),
    type: body.type || 'other',
    isPublic: body.isPublic === undefined ? true : !!body.isPublic,
    donateLink: body.donateLink || '',
    createdAt: new Date().toISOString()
  }
  events.unshift(newEvent)
  saveEvents(events)
  res.status(201).json(newEvent)
})

// DELETE /api/events/:id
app.delete('/api/events/:id', (req, res) => {
  const id = req.params.id
  let events = loadEvents()
  const before = events.length
  events = events.filter(e => e.id !== id)
  saveEvents(events)
  res.json({ deleted: before - events.length })
})

// GET /api/export -> returns JSON blob for download
app.get('/api/export', (req, res) => {
  const events = loadEvents()
  res.setHeader('Content-Disposition', 'attachment; filename=abmikechatgpt_export.json')
  res.json({ events })
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`abmikechatgpt backend listening on ${PORT}`))
