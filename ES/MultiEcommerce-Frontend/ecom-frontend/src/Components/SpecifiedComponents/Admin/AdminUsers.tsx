import React from 'react'
import { Alert, Card, CardContent, Stack, Typography } from '@mui/material'
import AdminLayout from './AdminLayout'
import { getAuthUser } from '../../../Pages/Config/auth'

export default function AdminUsers() {
  const u = getAuthUser()

  return (
    <AdminLayout>
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 1000 }}>
          Users Monitoring 👥
        </Typography>

        <Alert severity="info">
          Frontend-only demo. This page shows currently logged-in user (mock).
        </Alert>

        <Card sx={{ borderRadius: 5 }}>
          <CardContent>
            <Stack spacing={1}>
              <Typography sx={{ fontWeight: 900 }}>Current Session</Typography>
              <Typography>Name: <b>{u?.name}</b></Typography>
              <Typography>Email: <b>{u?.email}</b></Typography>
              <Typography>Role: <b>{u?.role}</b></Typography>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </AdminLayout>
  )
}
