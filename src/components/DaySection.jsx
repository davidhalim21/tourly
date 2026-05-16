import React, { useState } from 'react'
import { format, parseISO } from 'date-fns'
import EventCard from './EventCard'
import EventModal from './EventModal'
import { useTours } from '../context/TourContext'
import { useAuth } from '../context/AuthContext'

export default function DaySection({ day, tourId, onDeleteDay }) {
  const { addEvent, updateEvent, deleteEvent } = useTours()
  const { isAdmin } = useAuth()
  const [showModal, setShowModal] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)

  const dateLabel = (() => {
    try { return format(parseISO(day.date), 'EEEE, MMMM d') } catch { return day.date }
  })()

  function handleSave(data) {
    if (editingEvent?.id) updateEvent(tourId, day.id, editingEvent.id, data)
    else addEvent(tourId, day.id, data)
    setShowModal(false)
    setEditingEvent(null)
  }

  function handleEdit(event) { setEditingEvent(event); setShowModal(true) }
  function handleDelete(id) { if (confirm('Delete this event?')) deleteEvent(tourId, day.id, id) }

  return (
    <div style={{ marginBottom: '36px' }}>
      <div style={{
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        marginBottom: '14px', gap: '12px',
        paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div>
          <p style={{
            fontSize: '10px', fontWeight: '500', color: 'var(--amber)',
            textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '3px',
          }}>{dateLabel}</p>
          <h3 style={{
            fontSize: '18px', fontWeight: '600', color: 'var(--text)',
          }}>{day.city}</h3>
        </div>
        {isAdmin && (
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => { setEditingEvent(null); setShowModal(true) }} style={{
              padding: '7px 14px', background: 'var(--amber)',
              color: '#1A0F00', border: 'none', borderRadius: '8px',
              fontSize: '12px', fontWeight: '500', cursor: 'pointer',
            }}>+ Add event</button>
            <button onClick={() => confirm('Delete this day and all its events?') && onDeleteDay(day.id)} style={{
              padding: '7px 12px', background: 'rgba(212,126,126,0.12)', color: '#D47E7E',
              border: '1px solid rgba(212,126,126,0.2)', borderRadius: '8px', fontSize: '12px', cursor: 'pointer',
            }}>Delete day</button>
          </div>
        )}
      </div>

      {day.events.length === 0 ? (
        <div style={{
          padding: '28px', borderRadius: 'var(--radius)', textAlign: 'center',
          border: '1.5px dashed rgba(255,255,255,0.1)', color: 'var(--text-3)', fontSize: '14px',
        }}>
          No events yet{isAdmin ? ' — click "Add event" to get started' : ''}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {day.events.map(event => (
            <EventCard key={event.id} event={event}
              onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {showModal && (
        <EventModal event={editingEvent}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditingEvent(null) }} />
      )}
    </div>
  )
}
