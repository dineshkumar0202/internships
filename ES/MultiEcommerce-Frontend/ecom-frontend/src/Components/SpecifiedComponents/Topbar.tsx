import React from 'react'
import { AppBar, Toolbar, Typography, Box, Button, Chip } from '@mui/material'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import FavoriteIcon from '@mui/icons-material/Favorite'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import LogoutIcon from '@mui/icons-material/Logout'
import LoginIcon from '@mui/icons-material/Login'
import { getAuthUser, logout } from '../../Pages/Config/auth'
import { getCart, getWishlist } from '../../Pages/Data/store'

export default function Topbar() {
  const loc = useLocation()
  const nav = useNavigate()
  const user = getAuthUser()
  const cartCount = getCart().reduce((a, b) => a + b.qty, 0)
  const wishCount = getWishlist().length

  const onLogout = () => {
    logout()
    nav('/login')
  }

  return (
    <AppBar position="sticky" sx={{ bgcolor: '#131921', color: 'white' }}>
      <Toolbar sx={{ display: 'flex', gap: 2, alignItems: 'center', minHeight: 60 }}>
        {/* Logo */}
        <Typography
          component={Link}
          to="/home"
          variant="h5"
          sx={{ fontWeight: 'bold', color: 'white', textDecoration: 'none', mr: 2 }}
        >
          amazon<Box component="span" sx={{ fontSize: 14 }}>.in</Box>
        </Typography>

        {/* Location (Hidden on mobile) */}
        <Box sx={{ display: { xs: 'none', md: 'block' }, lineHeight: 1.2, mr: 1, cursor: 'pointer' }}>
          <Typography variant="caption" display="block" color="#ccc">Delivering to Mumbai 400001</Typography>
          <Typography variant="body2" fontWeight="bold">Update location</Typography>
        </Box>

        {/* Search Bar */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            bgcolor: 'white',
            borderRadius: 1,
            overflow: 'hidden',
            height: 40
          }}
        >
          <Box sx={{ bgcolor: '#f3f3f3', px: 2, display: 'flex', alignItems: 'center', borderRight: '1px solid #cdcdcd', color: '#555', cursor: 'pointer' }}>
            <Typography variant="caption">All</Typography>
          </Box>
          <Box component="input" sx={{ flex: 1, border: 'none', outline: 'none', px: 2 }} placeholder="Search Amazon.in" />
          <Box sx={{ bgcolor: '#febd69', width: 45, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', '&:hover': { bgcolor: '#f3a847' } }}>
            <Typography sx={{ color: '#131921' }}>🔍</Typography>
          </Box>
        </Box>

        {/* Right Interactions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>

          {/* Language (Hidden mobile) */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
            <Typography fontWeight="bold">EN</Typography>
          </Box>

          {/* Account */}
          <Box sx={{ lineHeight: 1.2, cursor: 'pointer' }}>
            <Typography variant="caption" display="block">Hello, {user ? user.name : 'sign in'}</Typography>
            <Typography variant="body2" fontWeight="bold">Account & Lists</Typography>
          </Box>

          {/* Orders (Hidden mobile) */}
          <Box sx={{ display: { xs: 'none', md: 'block' }, lineHeight: 1.2, cursor: 'pointer' }}>
            <Typography variant="caption" display="block">Returns</Typography>
            <Typography variant="body2" fontWeight="bold">& Orders</Typography>
          </Box>

          {/* Cart */}
          <Box component={Link} to="/cart" sx={{ display: 'flex', alignItems: 'end', color: 'white', textDecoration: 'none' }}>
            <ShoppingCartIcon fontSize="large" />
            <Typography fontWeight="bold" sx={{ mb: 0.5 }}>Cart</Typography>
            {cartCount > 0 && <span style={{ marginLeft: -15, marginBottom: 15, color: '#f08804', fontWeight: 'bold' }}>{cartCount}</span>}
          </Box>

        </Box>
      </Toolbar>

      {/* Sub-header Navigation */}
      <Box sx={{ bgcolor: '#232F3E', color: 'white', px: 2, py: 0.5, display: 'flex', gap: 2, overflowX: 'auto' }}>
        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>All</Typography>
        <Typography variant="body2">Amazon miniTV</Typography>
        <Typography variant="body2">Sell</Typography>
        <Typography variant="body2">Best Sellers</Typography>
        <Typography variant="body2" component={Link} to="/b2b" sx={{ color: 'white', textDecoration: 'none' }}>B2B Interface</Typography>
        <Typography variant="body2" component={Link} to="/qcommerce" sx={{ color: 'white', textDecoration: 'none' }}>Q-Commerce</Typography>
        <Typography variant="body2" component={Link} to="/c2c" sx={{ color: 'white', textDecoration: 'none' }}>C2C Resale</Typography>
      </Box>
    </AppBar>
  )
}
