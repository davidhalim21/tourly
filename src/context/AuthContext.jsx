import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const ADMIN_PASSWORD = 'tourly2024'

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const stored = sessionStorage.getItem('tourly_admin')
    if (stored === 'true') setIsAdmin(true)
  }, [])

  function login(password) {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true)
      sessionStorage.setItem('tourly_admin', 'true')
      return true
    }
    return false
  }

  function logout() {
    setIsAdmin(false)
    sessionStorage.removeItem('tourly_admin')
  }

  return (
    <AuthContext.Provider value={{ isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
