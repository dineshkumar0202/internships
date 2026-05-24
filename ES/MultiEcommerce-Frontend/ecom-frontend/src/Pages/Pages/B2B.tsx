import React from 'react'
import { Box, Grid, Stack, Typography, TextField, Chip } from '@mui/material'
import PageShell from '../../Components/WrapperComponents/PageShell'
import ProductCard from '../../Components/SpecifiedComponents/ProductCard'
import { products } from '../Data/mockData'

export default function B2B() {
  const [q, setQ] = React.useState('')
  const items = products.filter((p) => p.type === 'b2b').filter((p) => p.title.toLowerCase().includes(q.toLowerCase()))

  return (
    <PageShell>
      <Stack spacing={{ xs: 2, md: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 1000 }}>
            Wholesale Marketplace (B2B) 🏭
          </Typography>
          <Typography sx={{ opacity: 0.8 }}>
            IndiaMART style wholesale marketplace: buyer + seller concept (mock).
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
