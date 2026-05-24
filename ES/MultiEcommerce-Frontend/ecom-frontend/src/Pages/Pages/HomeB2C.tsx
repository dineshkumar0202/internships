import React from 'react'
import { Box, Grid, Stack, Typography, TextField, Paper } from '@mui/material'
import PageShell from '../../Components/WrapperComponents/PageShell'
import ProductCard from '../../Components/SpecifiedComponents/ProductCard'
import { products } from '../Data/mockData'

export default function HomeB2C() {
  const [q, setQ] = React.useState('')
  const items = products.filter((p) => p.type === 'b2c').filter((p) => p.title.toLowerCase().includes(q.toLowerCase()))

  return (
    <PageShell>
      <Stack spacing={2} sx={{ bgcolor: '#EAEDED', p: 2, mx: -2, my: -3 }}>



        {/* Hero Banner */}
        <Box sx={{
          height: { xs: 200, md: 350 },
          bgcolor: '#232F3E',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage: 'linear-gradient(to bottom, #232F3E 0%, #131921 100%)'
        }}>
          <Stack alignItems="center" spacing={2}>
            <Typography variant="h3" fontWeight="bold">Great Summer Sale</Typography>
            <Typography variant="h6">Up to 70% Off on Top Brands</Typography>
          </Stack>
        </Box>

        {/* Horizontal Bars */}
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <Paper sx={{ p: 2, flex: 1, textAlign: 'center', bgcolor: '#fff' }}>
            <Typography fontWeight="bold">Pay on Delivery</Typography>
            <Typography variant="caption">Cash/UPI available</Typography>
          </Paper>
          <Paper sx={{ p: 2, flex: 1, textAlign: 'center', bgcolor: '#fff' }}>
            <Typography fontWeight="bold">Free Returns</Typography>
            <Typography variant="caption">7 Days Replacement</Typography>
          </Paper>
          <Paper sx={{ p: 2, flex: 1, textAlign: 'center', bgcolor: '#fff' }}>
            <Typography fontWeight="bold">Amazon Delivered</Typography>
            <Typography variant="caption">Fast & Secure</Typography>
          </Paper>
        </Stack>

        {/* Quad Grids (2 Sections Side-by-Side) */}
        <Grid container spacing={2}>
          {/* Section 1: Categories */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>Revamp your home in style</Typography>
              <Grid container spacing={2}>
                {['Bedsheets', 'Decoration', 'Storage', 'Lighting'].map((item, i) => (
                  <Grid item xs={6} key={i}>
                    <Box sx={{ bgcolor: '#eee', height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 0.5 }}>
                      <Typography variant="caption">{item} Img</Typography>
                    </Box>
                    <Typography variant="caption" display="block">{item}</Typography>
                  </Grid>
                ))}
              </Grid>
              <Typography sx={{ color: '#007185', mt: 2, cursor: 'pointer' }}>Explore all</Typography>
            </Paper>
          </Grid>

          {/* Section 2: Electronics */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>Up to 60% off | Electronics</Typography>
              <Grid container spacing={2}>
                {['Laptops', 'Headphones', 'Smartwatches', 'Cameras'].map((item, i) => (
                  <Grid item xs={6} key={i}>
                    <Box sx={{ bgcolor: '#eee', height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 0.5 }}>
                      <Typography variant="caption">{item} Img</Typography>
                    </Box>
                    <Typography variant="caption" display="block">{item}</Typography>
                  </Grid>
                ))}
              </Grid>
              <Typography sx={{ color: '#007185', mt: 2, cursor: 'pointer' }}>See all deals</Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Two Large Cards Side-by-Side */}
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: 250, bgcolor: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <Typography variant="h5" fontWeight="bold">Prime Video</Typography>
              <Typography>Watch the latest movies & TV shows</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: 250, bgcolor: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <Typography variant="h5" fontWeight="bold">Amazon Music</Typography>
              <Typography>Ad-free music streaming</Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Product Grid */}
        <Box sx={{ p: 1 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>Recommended for You</Typography>
          <Grid container spacing={2}>
            {items.map((p) => (
              <Grid key={p.id} item xs={6} sm={4} md={3} lg={2.4}>
                <ProductCard p={p} />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Mock Footer */}
        <Box sx={{ bgcolor: '#232F3E', color: 'white', p: 4, mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ mb: 2 }}>Back to top</Typography>
          <Grid container spacing={4} justifyContent="center" sx={{ textAlign: 'left', maxWidth: 1000, mx: 'auto' }}>
            <Grid item xs={6} md={3}>
              <Typography fontWeight="bold" gutterBottom>Get to Know Us</Typography>
              <Typography variant="caption" display="block">About Us</Typography>
              <Typography variant="caption" display="block">Careers</Typography>
              <Typography variant="caption" display="block">Press Releases</Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography fontWeight="bold" gutterBottom>Connect with Us</Typography>
              <Typography variant="caption" display="block">Facebook</Typography>
              <Typography variant="caption" display="block">Twitter</Typography>
              <Typography variant="caption" display="block">Instagram</Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography fontWeight="bold" gutterBottom>Make Money</Typography>
              <Typography variant="caption" display="block">Sell on Amazon</Typography>
              <Typography variant="caption" display="block">Protect and Build</Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography fontWeight="bold" gutterBottom>Let Us Help You</Typography>
              <Typography variant="caption" display="block">Your Account</Typography>
              <Typography variant="caption" display="block">Returns Centre</Typography>
            </Grid>
          </Grid>
          <Typography variant="caption" sx={{ display: 'block', mt: 4 }}>© 1996-2024, Amazon.com, Inc. or its affiliates</Typography>
        </Box>

      </Stack>
    </PageShell>
  )
}
