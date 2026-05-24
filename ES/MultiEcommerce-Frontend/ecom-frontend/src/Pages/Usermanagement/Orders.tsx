import React from 'react'
import { Alert, Box, Card, CardContent, Chip, Divider, Stack, Typography } from '@mui/material'
import PageShell from '../../Components/WrapperComponents/PageShell'
import { getOrders, money } from '../Data/store'

export default function Orders() {
  const [orders, setOrders] = React.useState(getOrders())

  React.useEffect(() => {
    const on = () => setOrders(getOrders())
    window.addEventListener('storage', on)
    return () => window.removeEventListener('storage', on)
  }, [])

  return (
    <PageShell>
      <Stack spacing={3}>
        <Typography variant="h4" sx={{ fontWeight: 1000 }}>
          Orders 📦
        </Typography>

        {orders.length === 0 ? (
          <Alert severity="info">No orders yet.</Alert>
        ) : (
          <Stack spacing={2}>
            {orders.map((o) => (
              <Card key={o.id} sx={{ borderRadius: 5 }}>
                <CardContent>
                  <Stack spacing={1}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
                      <Typography sx={{ fontWeight: 1000 }}>Order #{o.id.slice(-6)}</Typography>
                      <Chip label={o.status} color="secondary" />
                    </Box>

                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      {new Date(o.createdAt).toLocaleString()} • Payment: {o.paymentMethod} • {o.deliveryType}
                    </Typography>

                    <Divider />

                    {o.items.map((x) => (
                      <Box key={x.product.id} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                        <Typography variant="body2">
                          {x.product.title} × {x.qty}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 900 }}>
                          {money(x.product.price * x.qty)}
                        </Typography>
                      </Box>
                    ))}

                    <Divider />
                    <Typography sx={{ fontWeight: 1000 }}>Total: {money(o.total)}</Typography>
                    <Typography variant="caption" sx={{ opacity: 0.75 }}>
                      Address: {o.address}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}
      </Stack>
    </PageShell>
  )
}
