// src/components/Footer.tsx - Premium Industrial Footer
import React from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Link,
  Stack,
  IconButton,
} from '@mui/material';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import RedditIcon from '@mui/icons-material/Reddit'; // Using Reddit as a placeholder for Dribbble or similar

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        pb: 4,
        pt: 10,
        backgroundColor: '#000', // Outside footer card
      }}
    >
      <Container maxWidth="xl">
        {/* Main Footer Card */}
        <Box
          sx={{
            backgroundColor: '#0a0a0a',
            borderRadius: '48px',
            p: { xs: 4, md: 8 },
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}
        >
          <Grid container spacing={6} sx={{ position: 'relative', zIndex: 1 }}>
            {/* Column 1: Identity */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Stack spacing={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ width: 32, height: 32, backgroundColor: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography sx={{ color: 'black', fontWeight: 900, fontSize: '0.8rem' }}>ES</Typography>
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: 'white', letterSpacing: '-0.02em' }}>
                        EthicSecur
                    </Typography>
                </Box>
                <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.5)', maxWidth: '300px', lineHeight: 1.6 }}>
                  Get in touch with our team to discuss your security and development needs.
                </Typography>
              </Stack>
            </Grid>

            {/* Column 2: Company */}
            <Grid size={{ xs: 6, md: 2 }}>
              <Typography variant="subtitle1" sx={{ color: 'rgba(255, 255, 255, 0.3)', fontWeight: 700, mb: 3, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                Company
              </Typography>
              <Stack spacing={1.5}>
                {['Home', 'About', 'Contact', 'Cases', 'Article'].map((item) => (
                  <Link
                    key={item}
                    href="#"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                      transition: 'color 0.2s',
                      '&:hover': { color: '#FF620A' },
                    }}
                  >
                    {item}
                  </Link>
                ))}
              </Stack>
            </Grid>

            {/* Column 3: Legal */}
            <Grid size={{ xs: 6, md: 2 }}>
              <Typography variant="subtitle1" sx={{ color: 'rgba(255, 255, 255, 0.3)', fontWeight: 700, mb: 3, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                Legal
              </Typography>
              <Stack spacing={1.5}>
                {['Privacy Policy', 'Licensing', 'Terms of Use'].map((item) => (
                  <Link
                    key={item}
                    href="#"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                      transition: 'color 0.2s',
                      '&:hover': { color: '#FF620A' },
                    }}
                  >
                    {item}
                  </Link>
                ))}
              </Stack>
            </Grid>
          </Grid>

          {/* Huge Signature Text */}
          <Box
            sx={{
              mt: { xs: 10, md: 15 },
              textAlign: 'center',
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: '12vw', md: '16vw' },
                fontWeight: 900,
                lineHeight: 0.8,
                letterSpacing: '-0.05em',
                background: 'linear-gradient(to bottom, #1a1a1a 0%, #FF620A 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                opacity: 0.8,
              }}
            >
              EthicSecur
            </Typography>
          </Box>

          {/* Bottom Bar */}
          <Box
            sx={{
              mt: 4,
              pt: 4,
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Typography sx={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.85rem' }}>
              © Copyright ES EthicSecur SofTec. All Rights Reserved
            </Typography>
            <Stack direction="row" spacing={1}>
              {[TwitterIcon, RedditIcon, LinkedInIcon].map((Icon, i) => (
                <IconButton
                  key={i}
                  sx={{
                    color: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)' },
                  }}
                >
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>
          </Box>

          {/* Decorative Glow */}
          <Box
            sx={{
              position: 'absolute',
              bottom: '-10%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '80%',
              height: '40%',
              background: 'radial-gradient(ellipse at bottom, rgba(255, 98, 10, 0.15) 0%, transparent 70%)',
              filter: 'blur(100px)',
              pointerEvents: 'none',
            }}
          />
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;