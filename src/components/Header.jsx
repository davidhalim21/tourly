import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Header() {
  const { isAdmin, isLoggedIn, currentUser, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header style={{
      padding: '0 24px', height: '60px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(13,31,28,0.92)', backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '34px', height: '34px', borderRadius: '10px',
          background: 'linear-gradient(135deg, #C8964A, #8B6530)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '17px',
        }}>🎸</div>
        <span style={{ fontWeight: '600', fontSize: '20px', color: 'var(--text)', letterSpacing: '-0.3px' }}>
          Tourly
        </span>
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
          </>
        )}
        {isLoggedIn && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-3)' }}>
              {currentUser?.username}
            </span>
            <button onClick={handleLogout} style={{
              background: 'transparent', border: '1px solid var(--border)',
              borderRadius: '10px', padding: '6px 14px', fontSize: '13px',
              color: 'var(--text-3)', cursor: 'pointer',
            }}>Sign out</button>
          </div>
        )}
      </div>
    </header>
  )
}
