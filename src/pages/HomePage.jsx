import React from 'react'
import { Link } from 'react-router-dom'
import { format, parseISO } from 'date-fns'
import Header from '../components/Header'
import { useTours } from '../context/TourContext'
import { useAuth } from '../context/AuthContext'

const TOUR_IMAGES = [
  'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80',
  'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
  'https://images.unsplash.com/photo-1429514513361-8fa32282fd5f?w=600&q=80',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80',
  'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&q=80',
]

function TourCard({ tour, index }) {
  const imgSrc = TOUR_IMAGES[index % TOUR_IMAGES.length]
  const totalEvents = tour.days.reduce((s, d) => s + d.events.length, 0)

  const fmt = (d) => { try { return format(parseISO(d), 'MMM d') } catch { return d } }

  return (
    <Link to={`/tour/${tour.id}`} style={{ textDecoration: 'none' }}>
      <div style={{
        borderRadius: 'var(--radius-xl)', overflow: 'hidden',
        border: '1px solid var(--border)',
        cursor: 'pointer', position: 'relative',
        transition: 'transform 0.2s, border-color 0.2s',
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'var(--border-2)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--border)' }}
      >
        <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
          <img src={imgSrc} alt="" style={{
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.55) saturate(0.8)',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(13,31,28,0.95) 0%, rgba(13,31,28,0.2) 60%, transparent 100%)',
          }} />
          <div style={{ position: 'absolute', top: '14px', left: '14px' }}>
            <div style={{
              width: '28px', height: '4px', borderRadius: '99px',
              background: tour.color || 'var(--amber)',
            }} />
          </div>
          <div style={{ position: 'absolute', bottom: '14px', left: '16px', right: '16px' }}>
            <p style={{
              fontSize: '18px', fontWeight: '600', color: '#fff',
              lineHeight: '1.2', marginBottom: '4px',
            }}>{tour.name}</p>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)' }}>{tour.band}</p>
          </div>
        </div>
        <div style={{
          background: 'var(--dark-3)', padding: '14px 16px',
          display: 'flex', gap: '20px',
        }}>
          {[
            { label: 'Dates', val: `${fmt(tour.startDate)} — ${fmt(tour.endDate)}` },
            { label: 'Days', val: tour.days.length },
            { label: 'Events', val: totalEvents },
          ].map(({ label, val }) => (
            <div key={label}>
              <p style={{ fontSize: '10px', color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '2px' }}>{label}</p>
              <p style={{ fontSize: '13px', color: 'var(--text)', fontWeight: '500' }}>{val}</p>
            </div>
          ))}
        </div>
      </div>
    </Link>
  )
}

export default function HomePage() {
  const { tours } = useTours()
  const { isAdmin } = useAuth()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark)' }}>
      <Header />

      <div style={{
        position: 'relative', overflow: 'hidden',
        background: 'var(--dark-2)',
        borderBottom: '1px solid var(--border)',
        padding: '32px 24px',
        textAlign: 'center',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'radial-gradient(circle at 50% 50%, var(--amber) 0%, transparent 70%)',
        }} />
        {isAdmin && (
          <Link to="/admin">
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'var(--amber)', borderRadius: '99px',
              padding: '10px 22px', cursor: 'pointer',
            }}>
              <span style={{ fontSize: '16px' }}>✈</span>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#1A0F00', letterSpacing: '0.2px' }}>
                Plan next trip
              </span>
            </div>
          </Link>
        )}
        {!isAdmin && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'var(--amber-pale)', borderRadius: '99px',
            padding: '10px 22px',
            border: '1px solid rgba(200,150,74,0.3)',
          }}>
            <span style={{ fontSize: '16px' }}>✈</span>
            <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--amber)', letterSpacing: '0.2px' }}>
              Next trip
            </span>
          </div>
        )}
      </div>

      <div style={{ maxWidth: '680px', margin: '0 auto', padding: '40px 24px' }}>
        {tours.length === 0 ? (
          <div style={{
            padding: '60px 24px', textAlign: 'center',
            border: '1.5px dashed rgba(255,255,255,0.08)',
            borderRadius: 'var(--radius-xl)',
          }}>
            <p style={{ fontSize: '44px', marginBottom: '14px' }}>🗺</p>
            <h2 style={{ fontSize: '20px', color: 'var(--text)', marginBottom: '8px' }}>No tours yet</h2>
            <p style={{ color: 'var(--text-3)', fontSize: '14px' }}>
              {isAdmin ? 'Go to "Manage" to create your first tour.' : 'The itinerary is being prepared.'}
            </p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '13px', color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: '500' }}>
                {tours.length} tour{tours.length !== 1 ? 's' : ''}
              </h2>
              {isAdmin && (
                <Link to="/admin">
                  <button style={{
                    padding: '7px 14px', background: 'var(--amber)',
                    color: '#1A0F00', border: 'none', borderRadius: '8px',
                    fontSize: '12px', fontWeight: '500', cursor: 'pointer',
                  }}>+ New tour</button>
                </Link>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {tours.map((t, i) => <TourCard key={t.id} tour={t} index={i} />)}
            </div>
          </>
        )}

        <div style={{
          marginTop: '48px', padding: '18px 20px',
          background: 'var(--dark-3)', borderRadius: 'var(--radius)',
          border: '1px solid var(--border)',
          display: 'flex', gap: '12px', alignItems: 'flex-start',
        }}>
          <span style={{ fontSize: '20px' }}>🔗</span>
          <p style={{ fontSize: '13px', color: 'var(--text-2)', lineHeight: '1.6' }}>
            <span style={{ color: 'var(--amber)', fontWeight: '500' }}>Share with your team: </span>
            Copy any tour's URL and send it. Everyone can view the full itinerary without logging in.
          </p>
        </div>
      </div>
    </div>
  )
}
