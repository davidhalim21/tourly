import React, { useState } from 'react'
import { getEventStyle, EVENT_TYPES } from '../utils/eventTypes'
import { useAuth } from '../context/AuthContext'

function DetailRow({ label, value }) {
  if (!value) return null
  return (
    <div style={{
      display: 'flex', gap: '12px', padding: '8px 0',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
    }}>
      <span style={{ color: 'var(--text-3)', fontSize: '12px', minWidth: '110px', flexShrink: 0, paddingTop: '1px' }}>{label}</span>
      <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: '400', lineHeight: '1.5' }}>{value}</span>
    </div>
  )
}

export default function EventCard({ event, onEdit, onDelete }) {
  const { isAdmin } = useAuth()
  const [expanded, setExpanded] = useState(false)
  const style = getEventStyle(event.type)
  const fields = EVENT_TYPES[event.type]?.fields || []

  return (
    <div style={{
      background: 'var(--dark-3)',
      borderRadius: 'var(--radius)',
      border: '1px solid var(--border)',
      overflow: 'hidden',
      transition: 'border-color 0.2s',
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-2)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: '14px',
          padding: '14px 16px', background: 'transparent', border: 'none',
          cursor: 'pointer', textAlign: 'left',
        }}
      >
        <div style={{
          width: '40px', height: '40px', borderRadius: '12px',
          background: style.bg, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: '18px', flexShrink: 0,
          border: `1px solid ${style.color}30`,
        }}>
          {style.icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
            <span style={{
              fontSize: '10px', fontWeight: '500', color: style.color,
              textTransform: 'uppercase', letterSpacing: '0.8px',
            }}>{style.label}</span>
            <span style={{
              fontSize: '11px', color: 'var(--text-3)',
              background: 'rgba(255,255,255,0.05)', padding: '1px 7px', borderRadius: '99px',
            }}>{event.time}</span>
          </div>
          <p style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)', lineHeight: '1.3' }}>
            {event.title}
          </p>
        </div>
        <span style={{
          fontSize: '16px', color: 'var(--text-3)', flexShrink: 0,
          transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
          transition: 'transform 0.2s', display: 'inline-block',
        }}>›</span>
      </button>

      {expanded && (
        <div style={{ padding: '0 16px 16px' }}>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
            {fields.map(field => (
              <DetailRow key={field.key} label={field.label} value={event.details?.[field.key]} />
            ))}
          </div>
          {isAdmin && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
              <button onClick={() => onEdit(event)} style={{
                padding: '7px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: '500',
                background: 'var(--amber-pale)', color: 'var(--amber-light)',
                border: '1px solid rgba(200,150,74,0.25)', cursor: 'pointer',
              }}>Edit</button>
              <button onClick={() => onDelete(event.id)} style={{
                padding: '7px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: '500',
                background: 'rgba(212,126,126,0.12)', color: '#D47E7E',
                border: '1px solid rgba(212,126,126,0.2)', cursor: 'pointer',
              }}>Delete</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
