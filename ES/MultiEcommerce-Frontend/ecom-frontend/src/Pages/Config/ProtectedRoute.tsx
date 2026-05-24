import React from 'react'
import { Navigate } from 'react-router-dom'
import { getAuthUser, Role } from './auth'

export default function ProtectedRoute({
  children,
  allow,
}: {
  children: React.ReactNode
  allow?: Role[]
}) {
  const user = getAuthUser()
  if (!user) return <Navigate to="/login" replace />
  if (allow && !allow.includes(user.role)) return <Navigate to="/home" replace />
  return <>{children}</>
}
