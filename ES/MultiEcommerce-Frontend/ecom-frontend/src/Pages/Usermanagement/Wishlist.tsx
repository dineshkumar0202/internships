import React from 'react'
import { Alert, Grid, Stack, Typography } from '@mui/material'
import PageShell from '../../Components/WrapperComponents/PageShell'
import ProductCard from '../../Components/SpecifiedComponents/ProductCard'
import { products } from '../Data/mockData'
import { getWishlist } from '../Data/store'

export default function Wishlist() {
  const [ids, setIds] = React.useState(getWishlist())

  React.useEffect(() => {
    const on = () => setIds(getWishlist())
    window.addEventListener('storage', on)
    return () => window.removeEventListener('storage', on)
  }, [])

  const items = products.filter((p) => ids.includes(p.id))

  return (
    <PageShell>
      <Stack spacing={3}>
        <Typography variant="h4" sx={{ fontWeight: 1000 }}>
          Wishlist ❤️
        </Typography>

        {items.length === 0 ? (
          <Alert severity="info">No items in wishlist.</Alert>
        ) : (
          <Grid container spacing={2.5}>
            {items.map((p) => (
              <Grid key={p.id} item xs={12} sm={6} md={4} lg={3}>
                <ProductCard p={p} />
              </Grid>
            ))}
          </Grid>
        )}
      </Stack>
    </PageShell>
  )
}
