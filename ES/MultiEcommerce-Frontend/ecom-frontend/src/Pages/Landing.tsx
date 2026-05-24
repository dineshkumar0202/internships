import React from 'react'
import { Box, Button, Card, CardContent, Grid, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2 }}>
      <Card sx={{ maxWidth: 980, borderRadius: 6 }}>
        <CardContent sx={{ p: { xs: 3, md: 5 } }}>
          <Stack spacing={2}>
            <Typography variant="h3" sx={{ fontWeight: 1000, lineHeight: 1.1 }}>
              Full E-Commerce Website (Frontend) 🛒
            </Typography>
            <Typography sx={{ opacity: 0.85 }}>
              One project showing <b>B2C</b>, <b>B2B</b>, <b>Q-Commerce</b>, <b>C2C</b>, Freelancers, Profile & Admin.
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Card sx={{ borderRadius: 5, bgcolor: 'rgba(37,99,235,0.08)' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: 900 }}>
                      User
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Browse stores, add to cart, wishlist, orders, payments.
                    </Typography>
                    <Button component={Link} to="/login" variant="contained" sx={{ mt: 2 }}>
                      Login as User
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card sx={{ borderRadius: 5, bgcolor: 'rgba(34,197,94,0.08)' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: 900 }}>
                      Admin
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Monitor orders, users, products, charts.
                    </Typography>
                    <Button component={Link} to="/login?role=admin" variant="contained" color="secondary" sx={{ mt: 2 }}>
                      Login as Admin
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              Tip: Use any email/password (mock). Role decides admin/user.
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
}
