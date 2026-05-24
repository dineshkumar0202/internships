export type Role = 'user' | 'admin'

export type AuthUser = {
  id: string
  name: string
  email: string
  role: Role
}

const AUTH_KEY = 'mec_auth_user'

export function getAuthUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    if (!raw) return null
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

export function setAuthUser(user: AuthUser) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user))
}

export function logout() {
  localStorage.removeItem(AUTH_KEY)
}

export function isAuthed() {
  return !!getAuthUser()
}

export function isAdmin() {
  return getAuthUser()?.role === 'admin'
}
