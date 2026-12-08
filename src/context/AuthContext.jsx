import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services'
import { getToken, setToken } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let alive = true
    if (!getToken()) {
      setReady(true)
      return () => {
        alive = false
      }
    }
    authService
      .me()
      .then((me) => alive && setUser(me))
      .catch(() => {
        setToken(null)
      })
      .finally(() => alive && setReady(true))
    return () => {
      alive = false
    }
  }, [])

  async function login(email, password) {
    const result = await authService.login(email, password)
    setToken(result.token)
    setUser(result.user)
    return result.user
  }

  async function register(payload) {
    const result = await authService.register(payload)
    setToken(result.token)
    setUser(result.user)
    return result.user
  }

  async function logout() {
    try {
      await authService.logout()
    } catch {
      // the token may already be gone; signing out locally is what matters
    }
    setToken(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, ready, login, register, logout, isAuthenticated: Boolean(user) }),
    [user, ready]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
