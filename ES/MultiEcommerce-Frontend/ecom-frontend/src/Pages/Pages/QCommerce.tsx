import React from 'react'
import { Box, Grid, Stack, Typography, TextField, Chip } from '@mui/material'
import PageShell from '../../Components/WrapperComponents/PageShell'
import ProductCard from '../../Components/SpecifiedComponents/ProductCard'
import { products } from '../Data/mockData'

export default function QCommerce() {
  const [q, setQ] = React.useState('')
  const items = products.filter((p) => p.type === 'qcommerce').filter((p) => p.title.toLowerCase().includes(q.toLowerCase()))

  return (
    <PageShell>
      <Stack spacing={{ xs: 2, md: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 1000 }}>
            Quick Commerce (Q-Commerce) ⚡
          </Typography>
          <Typography sx={{ opacity: 0.8 }}>
            Blinkit style quick commerce: 10-30 mins delivery (mock).
          </Typography>
        </Box>

        <TextField value={q} onChange={(e) => setQ(e.target.value)} label="Search products" fullWidth />

        <Grid container spacing={{ xs: 2, md: 2.5 }}>
          {items.map((p) => (
            <Grid key={p.id} item xs={12} sm={6} md={4} lg={3}>
              <ProductCard p={p} />
            </Grid>
          ))}
        </Grid>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="Frontend only" />
          <Chip label="Mock data" />
          <Chip label="LocalStorage cart + wishlist" />
        </Box>
      </Stack>
    </PageShell>
  )
}
