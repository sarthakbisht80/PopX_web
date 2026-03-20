import { createContext, useContext, useMemo, useState } from 'react'

const USERS_KEY = 'popx_users'
const SESSION_KEY = 'popx_session'

function safeParseJson(value, fallback) {
  try {
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase()
}

function loadUsers() {
  const raw = localStorage.getItem(USERS_KEY)
  const parsed = safeParseJson(raw, [])
  return Array.isArray(parsed) ? parsed : []
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function loadSessionUser() {
  const raw = localStorage.getItem(SESSION_KEY)
  const parsed = safeParseJson(raw, null)
  if (!parsed || typeof parsed !== 'object') return null
  if (!parsed.email) return null
  return parsed
}

function saveSessionUser(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

const AuthContext = createContext(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider />')
  return ctx
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadSessionUser())

  const api = useMemo(() => {
    return {
      user,
      register: async ({ name, email, password, phoneNumber, companyName, isAgency }) => {
        const users = loadUsers()
        const existing = users.find((u) => normalizeEmail(u.email) === normalizeEmail(email))
        if (existing) {
          return { ok: false, error: 'Email already registered.' }
        }

        const nextUser = {
          name,
          email,
          password,
          phoneNumber: phoneNumber || '',
          companyName: companyName || '',
          isAgency: Boolean(isAgency),
        }
        users.push(nextUser)
        saveUsers(users)

        const sessionUser = {
          name,
          email,
          phoneNumber: nextUser.phoneNumber,
          companyName: nextUser.companyName,
          isAgency: nextUser.isAgency,
        }
        saveSessionUser(sessionUser)
        setUser(sessionUser)
        return { ok: true }
      },
      login: async ({ email, password }) => {
        const users = loadUsers()
        const found = users.find(
          (u) =>
            normalizeEmail(u.email) === normalizeEmail(email) && u.password === password,
        )
        if (!found) return { ok: false, error: 'Invalid email or password.' }

        const sessionUser = {
          name: found.name,
          email: found.email,
          phoneNumber: found.phoneNumber || '',
          companyName: found.companyName || '',
          isAgency: Boolean(found.isAgency),
        }
        saveSessionUser(sessionUser)
        setUser(sessionUser)
        return { ok: true }
      },
      logout: async () => {
        localStorage.removeItem(SESSION_KEY)
        setUser(null)
      },
    }
  }, [user])

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>
}

