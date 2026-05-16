import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Header({ showAdminButton = true, transparent = false }) {
  const { isAdmin, login, logout } = useAuth()
  const navigate = useNavigate()
  const [showLogin, setShowLogin] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleLogin(e) {
    e.preventDefault()
    if (login(password)) {
      setShowLogin(false)
      setPassword('')
      setError('')
      navigate('/admin')
    } else {
      setError('Incorrect password')
    }
  }

  return (
    <>
      <header style={{
        padding: '0 24px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: transparent ? 'transparent' : 'rgba(13,31,28,0.92)',
        backdropFilter: transparent ? 'none' : 'blur(16px)',
        borderBottom: transparent ? 'none' : '1px solid rgba(255,255,255,0.06)',
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: '34px', height: '34px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #C8964A, #8B6530)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '17px',
          }}>🎸</div>
          <span style={{
            fontWeight: '600', fontSize: '20px',
            color: 'var(--text)', letterSpacing: '-0.3px',
          }}>Tourly</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {isAdmin && (
            <>
              <span style={{
                background: 'var(--amber-pale)', color: 'var(--amber-light)',
                padding: '4px 10px', borderRadius: '99px', fontSize: '12px', fontWeight: '500',
                border: '1px solid rgba(200,150,74,0.3)',
              }}>Admin</span>
              <Link to="/admin">
                <button style={{
                  background: 'transparent', border: '1px solid var(--border-2)',
                  borderRadius: '10px', padding: '6px 14px', fontSize: '13px',
                  color: 'var(--text-2)', cursor: 'pointer',
                }}>Manage</button>
              </Link>
              <button onClick={logout} style={{
                background: 'transparent', border: '1px solid var(--border)',
                borderRadius: '10px', padding: '6px 14px', fontSize: '13px',
                color: 'var(--text-3)', cursor: 'pointer',
              }}>Sign out</button>
            </>
          )}
          {!isAdmin && showAdminButton && (
            <button onClick={() => setShowLogin(true)} style={{
              background: 'var(--amber)',
              border: 'none', borderRadius: '10px', padding: '8px 18px',
              fontSize: '13px', color: '#1A0F00', fontWeight: '500', cursor: 'pointer',
            }}>
              Admin login
            </button>
          )}
        </div>
      </header>

      {showLogin && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
          backdropFilter: 'blur(8px)',
        }} onClick={() => setShowLogin(false)}>
          <div style={{
            background: 'var(--dark-3)', borderRadius: 'var(--radius-xl)',
            padding: '36px', width: '100%', maxWidth: '360px',
            border: '1px solid var(--border-2)',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ marginBottom: '28px', textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>🔐</div>
              <h2 style={{
                fontSize: '22px',
                fontWeight: '600', color: 'var(--text)', marginBottom: '6px',
              }}>Admin access</h2>
              <p style={{ color: 'var(--text-3)', fontSize: '14px' }}>Enter your password to manage tours</p>
            </div>
            <form onSubmit={handleLogin}>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoFocus
                style={{
                  width: '100%', padding: '12px 16px', borderRadius: '12px',
                  border: error ? '1.5px solid #D47E7E' : '1.5px solid var(--border-2)',
                  fontSize: '15px', background: 'var(--dark-2)',
                  color: 'var(--text)', outline: 'none', marginBottom: '8px',
                }}
              />
              {error && <p style={{ color: '#D47E7E', fontSize: '13px', marginBottom: '8px' }}>{error}</p>}
              <button type="submit" style={{
                width: '100%', padding: '12px', background: 'var(--amber)',
                color: '#1A0F00', border: 'none', borderRadius: '12px',
                fontSize: '15px', fontWeight: '500', cursor: 'pointer', marginTop: '4px',
              }}>Sign in</button>
              <button type="button" onClick={() => setShowLogin(false)} style={{
                width: '100%', padding: '10px', background: 'transparent',
                color: 'var(--text-3)', border: 'none', fontSize: '14px',
                cursor: 'pointer', marginTop: '8px',
              }}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
