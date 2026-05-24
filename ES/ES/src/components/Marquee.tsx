// src/components/Marquee.tsx - Partners Strip
import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';

const partners = [
  'MAAC', 'ZEROTWOFOUR', 'TRIKUT', 'ETHICSECUR', 'SOFTEC', 'DIGITAL GROWTH'
];

const Marquee: React.FC = () => {
  return (
    <Box sx={{ py: 6, backgroundColor: '#000', overflow: 'hidden', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
      <Container maxWidth="xl">
        <Typography 
            variant="caption" 
            sx={{ 
                color: 'rgba(255, 255, 255, 0.3)', 
                display: 'block', 
                textAlign: 'center', 
                mb: 4, 
                textTransform: 'uppercase', 
                letterSpacing: '0.2em',
                fontWeight: 700
            }}
        >
            Trusted by Industry Leaders
        </Typography>
        <Box sx={{ display: 'flex', position: 'relative' }}>
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{ display: 'flex', gap: '80px', whiteSpace: 'nowrap' }}
          >
            {[...partners, ...partners].map((partner, i) => (
              <Typography
                key={i}
                variant="h4"
                sx={{
                  color: 'rgba(255, 255, 255, 0.1)',
                  fontWeight: 900,
                  fontSize: { xs: '1.5rem', md: '2.5rem' },
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase'
                }}
              >
                {partner}
              </Typography>
            ))}
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default Marquee;
