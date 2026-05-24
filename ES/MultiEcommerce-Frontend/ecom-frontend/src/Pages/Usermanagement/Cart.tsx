import React from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Stack,
  Typography,
  IconButton,
  TextField,
  Alert,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import PageShell from '../../Components/WrapperComponents/PageShell'
import { getCart, setCart, money } from '../Data/store'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart() {
  const nav = useNavigate()
  const [items, setItems] = React.useState(getCart())

  React.useEffect(() => {
    const on = () => setItems(getCart())
    window.addEventListener('storage', on)
    return () => window.removeEventListener('storage', on)
  }, [])

  const inc = (id: string) => {
    const next = items.map((x) => (x.product.id === id ? { ...x, qty: x.qty + 1 } : x))
    setItems(next)
    setCart(next)
    window.dispatchEvent(new Event('storage'))
  }

  const dec = (id: string) => {
    const next = items
      .map((x) => (x.product.id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))
    setItems(next)
    setCart(next)
    window.dispatchEvent(new Event('storage'))
  }

  const remove = (id: string) => {
    const next = items.filter((x) => x.product.id !== id)
    setItems(next)
    setCart(next)
    window.dispatchEvent(new Event('storage'))
  }

  const total = items.reduce((a, b) => a + b.product.price * b.qty, 0)

  return (
    <PageShell>
      <Stack spacing={3}>
        <Typography variant="h4" sx={{ fontWeight: 1000 }}>
          Cart 🛒
        </Typography>

        {items.length === 0 ? (
          <Alert severity="warning">
            Your cart is empty. <Link to="/home">Go shopping</Link>
          </Alert>
        ) : (
          <Grid container spacing={2.5}>
            <Grid item xs={12} md={8}>
              <Stack spacing={2}>
                {items.map((x) => (
                  <Card key={x.product.id} sx={{ borderRadius: 5 }}>
                    <CardContent>
                      <Stack spacing={1}>
                        <Typography sx={{ fontWeight: 900 }}>{x.product.title}</Typography>
                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                          {x.product.category} • {money(x.product.price)}
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                          <Button onClick={() => dec(x.product.id)} variant="outlined">
                            -
                          </Button>
                          <TextField
                            value={x.qty}
                            size="small"
                            sx={{ width: 80 }}
                            inputProps={{ style: { textAlign: 'center' } }}
                          />
                          <Button onClick={() => inc(x.product.id)} variant="outlined">
                            +
                          </Button>

                          <Box sx={{ flex: 1 }} />
                          <IconButton onClick={() => remove(x.product.id)}>
                            <DeleteIcon />
                          </IconButton>
                        </Box>

                        <Divider />
                        <Typography sx={{ fontWeight: 900 }}>
                          Subtotal: {money(x.product.price * x.qty)}
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card sx={{ borderRadius: 5, position: 'sticky', top: 100 }}>
                <CardContent>
                  <Stack spacing={2}>
                    <Typography variant="h6" sx={{ fontWeight: 1000 }}>
                      Summary
                    </Typography>
                    <Typography sx={{ fontWeight: 900, fontSize: 22 }}>{money(total)}</Typography>
                    <Button onClick={() => nav('/checkout')} variant="contained" size="large">
                      Checkout
                    </Button>
                    <Button component={Link} to="/home" color="inherit">
                      Continue Shopping
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
      </Stack>
    </PageShell>
  )
}
