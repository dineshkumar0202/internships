import React from 'react'
import { Box, Card, CardContent, Grid, Stack, Typography } from '@mui/material'
import AdminLayout from './AdminLayout'
import { getOrders, getCart, getWishlist } from '../../../Pages/Data/store'
import { products } from '../../../Pages/Data/mockData'

export default function AdminDashboard() {
  const orders = getOrders()
  const cart = getCart()
  const wish = getWishlist()

  const totalRevenue = orders.reduce((a: number, b: any) => a + b.total, 0)

  return (
    <AdminLayout>
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 1000 }}>
          Dashboard 📊
        </Typography>

        <Grid container spacing={2.5}>
          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Typography sx={{ fontWeight: 900 }}>Orders</Typography>
                <Typography sx={{ fontSize: 30, fontWeight: 1000 }}>{orders.length}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Typography sx={{ fontWeight: 900 }}>Revenue</Typography>
                <Typography sx={{ fontSize: 30, fontWeight: 1000 }}>₹{totalRevenue.toLocaleString('en-IN')}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Typography sx={{ fontWeight: 900 }}>Wishlist</Typography>
                <Typography sx={{ fontSize: 30, fontWeight: 1000 }}>{wish.length}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Typography sx={{ fontWeight: 900 }}>Products</Typography>
                <Typography sx={{ fontSize: 30, fontWeight: 1000 }}>{products.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            Admin monitors all processes (mock) — orders, users, products, charts.
          </Typography>
        </Box>
      </Stack>
    </AdminLayout>
  )
}
