import React from 'react'
import { Box, Button, Card, CardContent, Divider, Stack, TextField, Typography, Alert } from '@mui/material'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { setAuthUser } from '../Config/auth'
import { uid } from '../Data/store'

function useQuery() {
  const { search } = useLocation()
  return React.useMemo(() => new URLSearchParams(search), [search])
}

export default function Login() {
  const nav = useNavigate()
  const q = useQuery()
  const forcedRole = q.get('role') === 'admin' ? 'admin' : 'user'
  const [mode, setMode] = React.useState<'login' | 'register'>('login')
  const [name, setName] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [err, setErr] = React.useState<string | null>(null)

  const submit = () => {
    setErr(null)
    if (!email || !password) {
      setErr('Email and Password required')
      return
    }
    const user = {
      id: uid('user'),
      name: name || 'User',
      email,
      role: forcedRole,
    } as const
    setAuthUser(user)
    nav(user.role === 'admin' ? '/admin' : '/home')
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2 }}>
      <Card sx={{ width: '100%', maxWidth: 520, borderRadius: 6 }}>
        <CardContent sx={{ p: 4 }}>
          <Stack spacing={2}>
            <Typography variant="h4" sx={{ fontWeight: 1000 }}>
              {forcedRole === 'admin' ? 'Admin' : 'User'} {mode === 'login' ? 'Login' : 'Register'} 🔐
            </Typography>

            <Alert severity="info">
              Frontend only. Any email/password works. Role is selected by the page URL.
            </Alert>

            {mode === 'register' && (
              <TextField value={name} onChange={(e) => setName(e.target.value)} label="Full Name" fullWidth />
            )}

            <TextField value={email} onChange={(e) => setEmail(e.target.value)} label="Email" fullWidth />
            <TextField
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              label="Password"
              type="password"
              fullWidth
            />

            {err && <Alert severity="error">{err}</Alert>}

            <Button onClick={submit} variant="contained" size="large">
              {mode === 'login' ? 'Login' : 'Create Account'}
            </Button>

            <Divider />

            <Button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
              {mode === 'login' ? 'New user? Register' : 'Already have account? Login'}
            </Button>

            <Button component={Link} to="/" color="inherit">
              Back to Landing
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
}
