import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 400))
    const success = login(username.trim(), password)
    setLoading(false)
    if (success) {
      navigate('/')
    } else {
      setError('Incorrect username or password')
    }
  }

  const inputStyle = {
    width: '100%', padding: '12px 16px', borderRadius: '12px',
    border: '1.5px solid rgba(255,255,255,0.1)',
    fontSize: '15px', outline: 'none',
    color: 'var(--text)', background: 'rgba(255,255,255,0.05)',
    transition: 'border-color 0.2s',
  }

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--dark)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '24px',
    }}>

      <div style={{ marginBottom: '40px', textAlign: 'center' }}>
        <div style={{
          width: '56px', height: '56px', borderRadius: '16px',
          background: 'linear-gradient(135deg, #C8964A, #8B6530)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '26px', margin: '0 auto 14px',
        }}>🎸</div>
        <h1 style={{
          fontSize: '26px', fontWeight: '600',
          color: 'var(--text)', letterSpacing: '-0.5px',
        }}>Tourly</h1>
        <p style={{ fontSize: '14px', color: 'var(--text-3)', marginTop: '4px' }}>
          Sign in to view your tour itinerary
        </p>
      </div>

      <div style={{
        width: '100%', maxWidth: '360px',
        background: 'var(--dark-3)', borderRadius: '20px',
        border: '1px solid var(--border-2)', padding: '28px',
      }}>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '14px' }}>
            <label style={{
              display: 'block', fontSize: '11px', fontWeight: '500',
              color: 'var(--text-3)', marginBottom: '6px',
              textTransform: 'uppercase', letterSpacing: '0.6px',
            }}>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoCapitalize="none"
              autoCorrect="off"
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = 'rgba(200,150,74,0.6)'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block', fontSize: '11px', fontWeight: '500',
              color: 'var(--text-3)', marginBottom: '6px',
              textTransform: 'uppercase', letterSpacing: '0.6px',
            }}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{
                ...inputStyle,
                borderColor: error ? 'rgba(212,126,126,0.5)' : 'rgba(255,255,255,0.1)',
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(200,150,74,0.6)'}
              onBlur={e => e.target.style.borderColor = error ? 'rgba(212,126,126,0.5)' : 'rgba(255,255,255,0.1)'}
            />
            {error && (
              <p style={{ fontSize: '13px', color: '#D47E7E', marginTop: '8px' }}>
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', padding: '13px',
              background: loading ? 'var(--amber-muted)' : 'var(--amber)',
              color: '#1A0F00', border: 'none', borderRadius: '12px',
              fontSize: '15px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 0.2s',
            }}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>

      <p style={{ fontSize: '12px', color: 'var(--text-3)', marginTop: '32px' }}>
        Contact your tour manager if you need access
      </p>
    </div>
  )
}
