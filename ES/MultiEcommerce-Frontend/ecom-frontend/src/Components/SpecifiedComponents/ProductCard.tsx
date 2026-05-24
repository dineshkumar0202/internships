import React from 'react'
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Button,
  Chip,
  Stack,
  IconButton,
  Tooltip,
} from '@mui/material'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import { Product } from '../../Pages/Data/mockData'
import { getCart, setCart, getWishlist, setWishlist, money } from '../../Pages/Data/store'

export default function ProductCard({ p }: { p: Product }) {
  const [wish, setWish] = React.useState(false)

  React.useEffect(() => {
    setWish(getWishlist().includes(p.id))
  }, [p.id])

  const addToCart = () => {
    const cart = getCart()
    const idx = cart.findIndex((x) => x.product.id === p.id)
    if (idx >= 0) cart[idx].qty += 1
    else cart.push({ product: p, qty: 1 })
    setCart(cart)
    window.dispatchEvent(new Event('storage'))
  }

  const toggleWish = () => {
    const ids = getWishlist()
    const exists = ids.includes(p.id)
    const next = exists ? ids.filter((x) => x !== p.id) : [...ids, p.id]
    setWishlist(next)
    setWish(!exists)
    window.dispatchEvent(new Event('storage'))
  }

  return (
    <Card sx={{ borderRadius: 4, overflow: 'hidden', height: '100%' }}>
      <Box sx={{ position: 'relative' }}>
        <CardMedia component="img" height="190" image={p.image} alt={p.title} />
        <Tooltip title={wish ? 'Remove from wishlist' : 'Add to wishlist'}>
          <IconButton
            onClick={toggleWish}
            sx={{
              position: 'absolute',
              top: 10,
              right: 10,
              bgcolor: 'rgba(255,255,255,0.9)',
            }}
          >
            {wish ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
          </IconButton>
        </Tooltip>
      </Box>

      <CardContent>
        <Stack spacing={1}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }} noWrap>
            {p.title}
          </Typography>

          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip size="small" label={p.category} />
            <Chip size="small" color="secondary" label={`⭐ ${p.rating}`} />
            {p.deliveryEta && <Chip size="small" label={p.deliveryEta} />}
            {p.sellerName && <Chip size="small" label={p.sellerName} />}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 900 }}>
              {money(p.price)}
            </Typography>
            {p.mrp && (
              <Typography variant="body2" sx={{ textDecoration: 'line-through', opacity: 0.7 }}>
                {money(p.mrp)}
              </Typography>
            )}
          </Box>

          <Button onClick={addToCart} variant="contained" startIcon={<AddShoppingCartIcon />}>
            Add to Cart
          </Button>

          {p.type === 'c2c' && (
            <Typography variant="caption" sx={{ opacity: 0.75 }}>
              C2C: Contact seller directly (mock)
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  )
}
