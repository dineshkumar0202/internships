import React from 'react'
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material'
import VerifiedIcon from '@mui/icons-material/Verified'
import PageShell from '../../Components/WrapperComponents/PageShell'
import { services } from '../Data/mockData'

export default function Services() {
  const [q, setQ] = React.useState('')
  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState<(typeof services)[number] | null>(null)

  const items = services.filter((s) => {
    const blob = `${s.name} ${s.title} ${s.category} ${s.skills.join(' ')}`.toLowerCase()
    return blob.includes(q.toLowerCase())
  })

  const hire = (s: (typeof services)[number]) => {
    setSelected(s)
    setOpen(true)
  }

  return (
    <PageShell>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 1000 }}>
            Verified Freelancers (Services) 🤝
          </Typography>
          <Typography sx={{ opacity: 0.8 }}>
            Customer can directly communicate with freelancer (mock). Categories as requested.
          </Typography>
        </Box>

        <TextField value={q} onChange={(e) => setQ(e.target.value)} label="Search freelancer / skill" fullWidth />

        <Grid container spacing={2.5}>
          {items.map((s) => (
            <Grid item xs={12} md={6} lg={4} key={s.id}>
              <Card sx={{ borderRadius: 5, height: '100%' }}>
                <CardContent>
                  <Stack spacing={1}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                      <Typography variant="h6" sx={{ fontWeight: 900 }}>
                        {s.name}
                      </Typography>
                      {s.verified && <Chip icon={<VerifiedIcon />} color="secondary" label="Verified" />}
                    </Box>

                    <Typography sx={{ fontWeight: 800 }}>{s.title}</Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      {s.category} • ⭐ {s.rating}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.85 }}>
                      Rate: <b>{s.rate}</b>
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {s.skills.map((k) => (
                        <Chip key={k} size="small" label={k} />
                      ))}
                    </Box>

                    <Button onClick={() => hire(s)} variant="contained">
                      Assign Task
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
          <DialogTitle>Assign Task</DialogTitle>
          <DialogContent>
            <Typography sx={{ mt: 1 }}>
              You are contacting: <b>{selected?.name}</b> ({selected?.title})
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
              This is a frontend-only demo. In real app you will open chat / ticket / contract.
            </Typography>
            <TextField sx={{ mt: 2 }} label="Task description" fullWidth multiline minRows={4} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)} color="inherit">
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)} variant="contained">
              Send Request
            </Button>
          </DialogActions>
        </Dialog>
      </Stack>
    </PageShell>
  )
}
