import React from 'react'
import { Box, List, ListItemButton, ListItemIcon, ListItemText, Divider, Typography } from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import Inventory2Icon from '@mui/icons-material/Inventory2'
import PeopleIcon from '@mui/icons-material/People'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import InsightsIcon from '@mui/icons-material/Insights'
import { Link, useLocation } from 'react-router-dom'

const items = [
  { label: 'Dashboard', to: '/admin', icon: <DashboardIcon /> },
  { label: 'Orders', to: '/admin/orders', icon: <ShoppingBagIcon /> },
  { label: 'Products', to: '/admin/products', icon: <Inventory2Icon /> },
  { label: 'Users', to: '/admin/users', icon: <PeopleIcon /> },
  { label: 'Charts', to: '/admin/charts', icon: <InsightsIcon /> },
]

export default function Sidebar() {
  const loc = useLocation()
  return (
    <Box
      sx={{
        width: 280,
        bgcolor: 'background.paper',
        borderRight: '1px solid rgba(0,0,0,0.08)',
        p: 2,
        borderRadius: 4,
        height: 'calc(100vh - 110px)',
        position: 'sticky',
        top: 88,
      }}
    >
      <Typography variant="subtitle1" sx={{ fontWeight: 900, mb: 1 }}>
        Admin Panel
      </Typography>
      <Divider sx={{ mb: 1 }} />
      <List dense>
        {items.map((it) => (
          <ListItemButton
            key={it.to}
            component={Link}
            to={it.to}
            selected={loc.pathname === it.to}
            sx={{ borderRadius: 3, mb: 0.5 }}
          >
            <ListItemIcon>{it.icon}</ListItemIcon>
            <ListItemText primary={it.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  )
}
