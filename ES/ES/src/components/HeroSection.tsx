// src/components/HeroSection.tsx - Precise Hero Replication
import React from 'react';
import { Container, Typography, Box, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroShapes from '../assets/hero-shapes.png';

const HeroSection: React.FC = () => {
  const { scrollY } = useScroll();
  
  // Parallax effects for the 3D shapes
  const y1 = useTransform(scrollY, [0, 800], [0, -150]);
  const y2 = useTransform(scrollY, [0, 800], [0, -300]);
  const y3 = useTransform(scrollY, [0, 800], [0, -100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <Box
      id="home"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: '#000000',
        color: '#ffffff',
        pt: 12,
        boxShadow: 'none !important', // KILL any mysterious blue inset shadow
      }}
    >
      {/* Background Glows - Warm orange tones */}
      <Box sx={{ position: 'absolute', top: '5%', right: '5%', width: '40vw', height: '40vw', background: 'radial-gradient(circle, rgba(255, 98, 10, 0.12) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none' }} />
      <Box sx={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '50vw', height: '40vw', background: 'radial-gradient(circle, rgba(255, 98, 10, 0.08) 0%, transparent 70%)', filter: 'blur(120px)', pointerEvents: 'none' }} />

      <Container maxWidth="lg">
        <Stack
          spacing={6}
          alignItems="center"
          textAlign="center"
          sx={{ position: 'relative', zIndex: 10, boxShadow: 'none' }}
        >
          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Typography
              variant="h1"
              sx={{
                fontWeight: 600,
                fontSize: { xs: '3rem', md: '60px', lg: '80px' },
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: '#ffffff',
                mb: 1
              }}
            >
              Your Dreams Lead,
              <Box
                component="span"
                sx={{
                  display: 'block',
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #FF620A 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mt: 0.5,
                }}
              >
                We Secure the Way.
              </Box>
            </Typography>
          </motion.div>

          {/* Subheadline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Typography
              variant="body1"
              sx={{
                maxWidth: '600px',
                color: 'rgba(255, 255, 255, 0.6)',
                fontWeight: 400,
                fontSize: { xs: '1rem', md: '1.25rem' },
                lineHeight: 1.5,
              }}
            >
              We protect your ambitions with reliable, end-to-end security—so you can move forward without hesitation.
            </Typography>
          </motion.div>

          {/* Start Journey Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Box
              component="a"
              href="#services"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '100px',
                pl: 1,
                pr: 4,
                py: 1,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  transform: 'scale(1.02)',
                  borderColor: 'rgba(255, 98, 10, 0.3)',
                  boxShadow: '0 0 30px rgba(255, 98, 10, 0.15)'
                },
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  backgroundColor: '#FF620A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  mr: 2,
                }}
              >
                <ArrowForwardIcon fontSize="small" />
              </Box>
              <Typography sx={{ color: '#ffffff', fontWeight: 600, fontSize: '0.95rem' }}>
                Start Journey
              </Typography>
            </Box>
          </motion.div>
        </Stack>
      </Container>

      {/* Glossy 3D Shapes with Parallax */}
      <Box sx={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, pointerEvents: 'none', zIndex: 1, boxShadow: 'none' }}>
        {/* Ribbed Sphere */}
        <motion.div style={{ y: y1, opacity, position: 'absolute', top: '15%', right: '15%' }}>
          <Box
            component="img"
            src={heroShapes}
            sx={{
              width: { xs: 150, md: 300 },
              height: 'auto',
              clipPath: 'inset(0 0 50% 0)', 
              transform: 'scale(2)',
              filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5)) brightness(1.1)'
            }}
          />
        </motion.div>

        {/* Faceted Star Sphere */}
        <motion.div style={{ y: y2, opacity, position: 'absolute', bottom: '20%', right: '25%' }}>
          <Box
            component="img"
            src={heroShapes}
            sx={{
              width: { xs: 120, md: 240 },
              height: 'auto',
              clipPath: 'inset(55% 55% 0 0)',
              transform: 'scale(2.5)',
              filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.4)) contrast(1.2)'
            }}
          />
        </motion.div>

        {/* 3D Cross Connector */}
        <motion.div style={{ y: y3, opacity, position: 'absolute', top: '65%', right: '5%' }}>
          <Box
            component="img"
            src={heroShapes}
            sx={{
              width: { xs: 160, md: 320 },
              height: 'auto',
              clipPath: 'inset(45% 0 0 45%)',
              transform: 'scale(2)',
              filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.6)) grayscale(0.2)'
            }}
          />
        </motion.div>
      </Box>
    </Box>
  );
};

export default HeroSection;