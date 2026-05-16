import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const USERS = [
  { username: 'lombasihir', password: 'LS123!', role: 'viewer' },
  { username: 'lsadmin', password: 'lsadmin123', role: 'admin' },
]

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const stored = sessionStorage.getItem('tourly_user')
    if (stored) {
      const user = JSON.parse(stored)
      setCurrentUser(user)
      setIsLoggedIn(true)
      setIsAdmin(user.role === 'admin')
    }
  }, [])

  function login(username, password) {
    const user = USERS.find(u => u.username === username && u.password === password)
    if (user) {
      setCurrentUser(user)
      setIsLoggedIn(true)
      setIsAdmin(user.role === 'admin')
      sessionStorage.setItem('tourly_user', JSON.stringify(user))
      return true
    }
    return false
  }

  function logout() {
    setCurrentUser(null)
    setIsLoggedIn(false)
    setIsAdmin(false)
    sessionStorage.removeItem('tourly_user')
  }

  return (
    <AuthContext.Provider value={{ isAdmin, isLoggedIn, currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
