import React from 'react'
import { Card, CardContent, Chip, Grid, Stack, Typography } from '@mui/material'
import AdminLayout from './AdminLayout'
import { products } from '../../../Pages/Data/mockData'

export default function AdminProducts() {
  return (
    <AdminLayout>
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 1000 }}>
          Products Monitoring 📦
        </Typography>

        <Grid container spacing={2.5}>
          {products.map((p: any) => (
            <Grid item xs={12} md={6} lg={4} key={p.id}>
              <Card sx={{ borderRadius: 5 }}>
                <CardContent>
                  <Stack spacing={1}>
                    <Typography sx={{ fontWeight: 900 }}>{p.title}</Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Type: {p.type}
                    </Typography>
                    <Chip label={p.category} sx={{ width: 'fit-content' }} />
                    {p.sellerName && <Chip label={`Seller: ${p.sellerName}`} sx={{ width: 'fit-content' }} />}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </AdminLayout>
  )
}
