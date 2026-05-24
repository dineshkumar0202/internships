// src/components/CoreFeatures.tsx - Animated Features
import React from 'react';
import { Container, Grid, Card, CardContent, Typography, Box } from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import { motion } from 'framer-motion';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card
        elevation={0}
        sx={{
          height: '100%',
          backgroundColor: '#ffffff',
          border: '1px solid',
          borderColor: 'rgba(0,0,0,0.05)',
          borderRadius: '32px',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-12px)',
            boxShadow: '0 30px 60px -12px rgba(0,0,0,0.1)',
            borderColor: 'primary.main',
          },
        }}
      >
        <CardContent sx={{ p: 5 }}>
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 98, 10, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 4,
              color: 'primary.main',
            }}
          >
              {icon}
          </Box>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 800, color: 'text.primary', fontSize: '1.5rem', letterSpacing: '-0.02em' }}>
            {title}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7, fontSize: '1rem' }}>
            {description}
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const CoreFeatures: React.FC = () => {
  const features = [
    {
      icon: <SecurityIcon sx={{ fontSize: '2.5rem' }} />,
      title: 'Secure Infrastructure',
      description: 'Robust and scalable IT infrastructure designed to protect your digital assets while supporting growth.',
    },
    {
      icon: <SpeedIcon sx={{ fontSize: '2.5rem' }} />,
      title: 'Process Optimization',
      description: 'Technology-driven solutions that streamline operations and enhance efficiency across your organization.',
    },
    {
      icon: <IntegrationInstructionsIcon sx={{ fontSize: '2.5rem' }} />,
      title: 'Integrated Security Solutions',
      description: 'Comprehensive cybersecurity services that provide end-to-end protection for your digital ecosystem.',
    },
  ];

  return (
    <Box id="features" sx={{ py: 15, backgroundColor: 'background.default' }}>
      <Container maxWidth="lg">
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <Typography
            variant="h2"
            textAlign="center"
            sx={{ mb: 10, color: 'text.primary', fontWeight: 800, letterSpacing: '-0.04em' }}
            >
            Built for <Box component="span" sx={{ color: 'primary.main' }}>Secure</Box>,{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>Scalable</Box> Digital Growth
            </Typography>
        </motion.div>
        
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid key={index} size={{ xs: 12, md: 4 }}>
              <FeatureCard {...feature} index={index} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CoreFeatures;