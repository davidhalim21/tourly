import React, { useState, useEffect } from 'react'
import { EVENT_TYPES } from '../utils/eventTypes'

const inputStyle = {
  width: '100%', padding: '10px 14px', borderRadius: '10px',
  border: '1.5px solid rgba(255,255,255,0.1)',
  fontSize: '14px', outline: 'none',
  color: 'var(--text)', background: 'var(--dark-2)',
}
const labelStyle = {
  display: 'block', fontSize: '11px', fontWeight: '500',
  color: 'var(--text-3)', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.5px',
}

export default function EventModal({ event, onSave, onClose }) {
  const isEditing = Boolean(event?.id)
  const [type, setType] = useState(event?.type || 'flight')
  const [time, setTime] = useState(event?.time || '09:00')
  const [title, setTitle] = useState(event?.title || '')
  const [details, setDetails] = useState(event?.details || {})
  const fields = EVENT_TYPES[type]?.fields || []

  useEffect(() => {
    if (!isEditing) { setDetails({}); setTitle('') }
  }, [type])

  function setDetail(k, v) { setDetails(prev => ({ ...prev, [k]: v })) }

  function handleSave() {
    if (!title.trim()) return alert('Please enter a title.')
    onSave({ type, time, title: title.trim(), details })
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
      zIndex: 1000, overflowY: 'auto', padding: '40px 16px',
      backdropFilter: 'blur(8px)',
    }} onClick={onClose}>
      <div style={{
        background: 'var(--dark-3)', borderRadius: 'var(--radius-xl)',
        width: '100%', maxWidth: '500px',
        border: '1px solid var(--border-2)',
      }} onClick={e => e.stopPropagation()}>

        <div style={{ padding: '24px 24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '22px' }}>
            <h2 style={{
              fontSize: '20px',
              fontWeight: '600', color: 'var(--text)',
            }}>
              {isEditing ? 'Edit event' : 'Add event'}
            </h2>
            <button onClick={onClose} style={{
              background: 'rgba(255,255,255,0.06)', border: 'none',
              width: '32px', height: '32px', borderRadius: '50%',
              fontSize: '18px', color: 'var(--text-2)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>×</button>
          </div>

          {!isEditing && (
            <div style={{ marginBottom: '18px' }}>
              <label style={labelStyle}>Event type</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {Object.entries(EVENT_TYPES).map(([key, cfg]) => (
                  <button key={key} onClick={() => setType(key)} style={{
                    padding: '6px 13px', borderRadius: '99px', fontSize: '12px',
                    fontWeight: '500', cursor: 'pointer',
                    border: '1.5px solid',
                    borderColor: type === key ? cfg.color : 'rgba(255,255,255,0.1)',
                    background: type === key ? cfg.bg : 'transparent',
                    color: type === key ? cfg.color : 'var(--text-3)',
                    transition: 'all 0.15s',
                  }}>
                    {cfg.icon} {cfg.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px', gap: '12px', marginBottom: '14px' }}>
            <div>
              <label style={labelStyle}>Title</label>
              <input style={inputStyle} placeholder="e.g. Flight to Jakarta"
                value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Time</label>
              <input type="time" style={{ ...inputStyle, colorScheme: 'dark' }}
                value={time} onChange={e => setTime(e.target.value)} />
            </div>
          </div>
        </div>

        <div style={{ padding: '0 24px', maxHeight: '360px', overflowY: 'auto' }}>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px', paddingBottom: '4px' }}>
            <p style={{ fontSize: '11px', fontWeight: '500', color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: '14px' }}>
              Details
            </p>
            {fields.map(field => (
              <div key={field.key} style={{ marginBottom: '12px' }}>
                <label style={labelStyle}>{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }}
                    placeholder={field.placeholder}
                    value={details[field.key] || ''}
                    onChange={e => setDetail(field.key, e.target.value)} />
                ) : (
                  <input type={field.type} style={{ ...inputStyle, colorScheme: field.type === 'time' ? 'dark' : 'normal' }}
                    placeholder={field.placeholder}
                    value={details[field.key] || ''}
                    onChange={e => setDetail(field.key, e.target.value)} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div style={{
          padding: '16px 24px 24px', display: 'flex', gap: '10px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <button onClick={handleSave} style={{
            flex: 1, padding: '11px', background: 'var(--amber)',
            color: '#1A0F00', border: 'none', borderRadius: '10px',
            fontSize: '14px', fontWeight: '500', cursor: 'pointer',
          }}>{isEditing ? 'Save changes' : 'Add event'}</button>
          <button onClick={onClose} style={{
            padding: '11px 20px', background: 'rgba(255,255,255,0.06)',
            color: 'var(--text-2)', border: '1px solid var(--border)',
            borderRadius: '10px', fontSize: '14px', cursor: 'pointer',
          }}>Cancel</button>
        </div>
      </div>
    </div>
  )
}
