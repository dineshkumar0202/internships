import React from 'react'
import { Alert, Card, CardContent, Divider, Stack, Typography } from '@mui/material'
import AdminLayout from './AdminLayout'
import { getOrders, money } from '../../../Pages/Data/store'

export default function AdminOrders() {
  const orders = getOrders()

  return (
    <AdminLayout>
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 1000 }}>
          Orders Monitoring 📦
        </Typography>

        {orders.length === 0 ? (
          <Alert severity="info">No orders yet.</Alert>
        ) : (
          orders.map((o: any) => (
            <Card key={o.id} sx={{ borderRadius: 5 }}>
              <CardContent>
                <Stack spacing={1}>
                  <Typography sx={{ fontWeight: 1000 }}>Order #{o.id.slice(-6)}</Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    {new Date(o.createdAt).toLocaleString()} • {o.paymentMethod} • {o.deliveryType}
                  </Typography>
                  <Divider />
                  <Typography sx={{ fontWeight: 900 }}>Total: {money(o.total)}</Typography>
                </Stack>
              </CardContent>
            </Card>
          ))
        )}
      </Stack>
    </AdminLayout>
  )
}
