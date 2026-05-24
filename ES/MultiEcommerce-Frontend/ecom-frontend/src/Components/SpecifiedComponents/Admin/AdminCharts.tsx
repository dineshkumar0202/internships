import React from 'react'
import { Card, CardContent, Grid, Stack, Typography } from '@mui/material'
import AdminLayout from './AdminLayout'
import { getOrders } from '../../../Pages/Data/store'
import { products } from '../../../Pages/Data/mockData'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

export default function AdminCharts() {
  const orders = getOrders()

  const byType = ['b2c', 'b2b', 'qcommerce', 'c2c'].map((t: any) => ({
    name: t,
    products: products.filter((p: any) => p.type === t).length,
  }))

  const payment = ['UPI', 'Card', 'COD'].map((p: any) => ({
    name: p,
    value: orders.filter((o: any) => o.paymentMethod === p).length,
  }))

  return (
    <AdminLayout>
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 1000 }}>
          Charts 📈
        </Typography>

        <Grid container spacing={2.5}>
          <Grid item xs={12} lg={7}>
            <Card sx={{ borderRadius: 5, height: 380 }}>
              <CardContent sx={{ height: '100%' }}>
                <Typography sx={{ fontWeight: 900, mb: 2 }}>Products by Type</Typography>
                <ResponsiveContainer width="100%" height="90%">
                  <BarChart data={byType}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="products" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} lg={5}>
            <Card sx={{ borderRadius: 5, height: 380 }}>
              <CardContent sx={{ height: '100%' }}>
                <Typography sx={{ fontWeight: 900, mb: 2 }}>Payments (Orders)</Typography>
                <ResponsiveContainer width="100%" height="90%">
                  <PieChart>
                    <Pie data={payment} dataKey="value" nameKey="name" outerRadius={120} label />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Stack>
    </AdminLayout>
  )
}
