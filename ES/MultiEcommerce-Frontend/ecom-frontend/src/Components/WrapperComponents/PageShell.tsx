import React from 'react'
import { Container, Box } from '@mui/material'
import Topbar from '../SpecifiedComponents/Topbar'

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Topbar />
      <Container maxWidth="xl" sx={{ py: 3 }}>
        {children}
      </Container>
    </Box>
  )
}
