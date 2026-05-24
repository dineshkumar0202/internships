import React from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
} from '@mui/material'
import PageShell from '../../Components/WrapperComponents/PageShell'
import { getCart, setCart, getAddress, setAddress, getOrders, setOrders, money, uid } from '../Data/store'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const nav = useNavigate()
  const [items] = React.useState(getCart())
  const [addr, setAddrState] = React.useState(getAddress())
  const [pm, setPm] = React.useState<'UPI' | 'Card' | 'COD'>('UPI')
  const [deliveryType, setDeliveryType] = React.useState<'Standard' | 'Express'>('Standard')

  const total = items.reduce((a, b) => a + b.product.price * b.qty, 0)

  const place = () => {
    if (items.length === 0) return
    setAddress(addr)

    const order = {
      id: uid('ord'),
      createdAt: new Date().toISOString(),
      items,
      total,
      paymentMethod: pm,
      status: 'Placed',
      deliveryType,
      address: addr,
    } as const

    const orders = [order, ...getOrders()]
    setOrders(orders)
    setCart([])
    window.dispatchEvent(new Event('storage'))
    nav('/orders')
  }

  return (
    <PageShell>
      <Stack spacing={3}>
        <Typography variant="h4" sx={{ fontWeight: 1000 }}>
          Checkout 💳
        </Typography>

        {items.length === 0 ? (
          <Alert severity="warning">No items in cart.</Alert>
        ) : (
          <Grid container spacing={2.5}>
            <Grid item xs={12} md={7}>
              <Stack spacing={2}>
                <Card sx={{ borderRadius: 5 }}>
                  <CardContent>
                    <Stack spacing={1}>
                      <Typography variant="h6" sx={{ fontWeight: 900 }}>
                        Delivery Address
                      </Typography>
                      <TextField value={addr} onChange={(e) => setAddrState(e.target.value)} fullWidth multiline minRows={3} />
                    </Stack>
                  </CardContent>
                </Card>

                <Card sx={{ borderRadius: 5 }}>
                  <CardContent>
                    <Stack spacing={1}>
                      <Typography variant="h6" sx={{ fontWeight: 900 }}>
                        Delivery Type
                      </Typography>
                      <RadioGroup value={deliveryType} onChange={(e) => setDeliveryType(e.target.value as any)}>
                        <FormControlLabel value="Standard" control={<Radio />} label="Standard (2-5 days)" />
                        <FormControlLabel value="Express" control={<Radio />} label="Express (1-2 hours for Q-Commerce demo)" />
                      </RadioGroup>
                    </Stack>
                  </CardContent>
                </Card>

                <Card sx={{ borderRadius: 5 }}>
                  <CardContent>
                    <Stack spacing={1}>
                      <Typography variant="h6" sx={{ fontWeight: 900 }}>
                        Payment Method
                      </Typography>
                      <RadioGroup value={pm} onChange={(e) => setPm(e.target.value as any)}>
                        <FormControlLabel value="UPI" control={<Radio />} label="UPI" />
                        <FormControlLabel value="Card" control={<Radio />} label="Card" />
                        <FormControlLabel value="COD" control={<Radio />} label="Cash on Delivery" />
                      </RadioGroup>
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            </Grid>

            <Grid item xs={12} md={5}>
              <Card sx={{ borderRadius: 5, position: 'sticky', top: 100 }}>
                <CardContent>
                  <Stack spacing={2}>
                    <Typography variant="h6" sx={{ fontWeight: 1000 }}>
                      Order Summary
                    </Typography>

                    <Divider />
                    {items.map((x) => (
                      <Box key={x.product.id} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                        <Typography variant="body2">
                          {x.product.title} × {x.qty}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 800 }}>
                          {money(x.product.price * x.qty)}
                        </Typography>
                      </Box>
                    ))}

                    <Divider />
                    <Typography sx={{ fontWeight: 1000, fontSize: 22 }}>{money(total)}</Typography>

                    <Button onClick={place} variant="contained" size="large">
                      Place Order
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
