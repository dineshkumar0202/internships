import React from 'react'
import { Box, Card, CardContent, Chip, Grid, Stack, Typography } from '@mui/material'
import PageShell from '../../Components/WrapperComponents/PageShell'
import { getAuthUser } from '../Config/auth'
import { getWishlist, getCart, getOrders, getAddress } from '../Data/store'

export default function Profile() {
  const user = getAuthUser()
  const cart = getCart()
  const wish = getWishlist()
  const orders = getOrders()
  const addr = getAddress()

  return (
    <PageShell>
      <Stack spacing={3}>
        <Typography variant="h4" sx={{ fontWeight: 1000 }}>
          Profile 👤
        </Typography>

        <Grid container spacing={2.5}>
          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Stack spacing={1}>
                  <Typography sx={{ fontWeight: 1000 }}>Account</Typography>
                  <Typography>Name: <b>{user?.name}</b></Typography>
                  <Typography>Email: <b>{user?.email}</b></Typography>
                  <Chip label={`Role: ${user?.role}`} sx={{ width: 'fit-content' }} />
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Stack spacing={1}>
                  <Typography sx={{ fontWeight: 1000 }}>Saved Address</Typography>
                  <Typography variant="body2" sx={{ opacity: 0.85 }}>
                    {addr}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Typography sx={{ fontWeight: 1000 }}>Wishlist</Typography>
                <Typography sx={{ fontSize: 28, fontWeight: 1000 }}>{wish.length}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Typography sx={{ fontWeight: 1000 }}>Cart Items</Typography>
                <Typography sx={{ fontSize: 28, fontWeight: 1000 }}>
                  {cart.reduce((a, b) => a + b.qty, 0)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Typography sx={{ fontWeight: 1000 }}>Orders</Typography>
                <Typography sx={{ fontSize: 28, fontWeight: 1000 }}>{orders.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Stack>
    </PageShell>
  )
}
