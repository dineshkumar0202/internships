import React from 'react'
import { Box, Grid } from '@mui/material'
import PageShell from '../../../Components/WrapperComponents/PageShell'
import Sidebar from '../../../Components/WrapperComponents/Sidebar'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell>
      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4} lg={3}>
          <Sidebar />
        </Grid>
        <Grid item xs={12} md={8} lg={9}>
          <Box>{children}</Box>
        </Grid>
      </Grid>
    </PageShell>
  )
}
