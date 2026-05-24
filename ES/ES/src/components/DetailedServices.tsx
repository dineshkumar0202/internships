// src/components/DetailedServices.tsx - Detailed Services Bento Grid
import React from 'react';
import {
  Container,
  Typography,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { motion } from 'framer-motion';

interface ServiceProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  gridArea?: string;
  isLarge?: boolean;
}

const ServiceCard: React.FC<ServiceProps> = ({ title, subtitle, description, features, gridArea, isLarge }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ gridArea, height: '100%' }}
    >
      <Box
        sx={{
          p: 5,
          borderRadius: '48px',
          background: '#ffffff',
          border: '1px solid',
          borderColor: 'rgba(0,0,0,0.06)',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          overflow: 'hidden',
          position: 'relative',
          '&:hover': {
            borderColor: 'primary.main',
            boxShadow: '0 40px 80px -15px rgba(255, 98, 10, 0.15)',
            transform: 'translateY(-12px)',
          },
        }}
      >
        {/* Placeholder for Graphic/Visual */}
        {isLarge && (
            <Box 
                sx={{ 
                    width: '100%', 
                    height: '160px', 
                    mb: 4, 
                    borderRadius: '24px',
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(0,0,0,0.04)'
                }}
            >
                <Box sx={{ width: '60%', height: '4px', background: 'primary.main', opacity: 0.2, borderRadius: 2 }} />
            </Box>
        )}

        <Typography variant="h4" sx={{ fontWeight: 800, fontSize: '1.8rem', color: 'text.primary', mb: 1, letterSpacing: '-0.02em' }}>
          {title}
        </Typography>
        <Typography
          variant="h6"
          sx={{ color: 'primary.main', mb: 3, fontSize: '1rem', fontWeight: 600 }}
        >
          {subtitle}
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.6, fontSize: '1rem', mb: 4 }}>
          {description}
        </Typography>
        
        <Box sx={{ mt: 'auto' }}>
            <List dense disablePadding>
            {features.map((feature, index) => (
                <ListItem key={index} disableGutters sx={{ py: 0.75 }}>
                <ListItemIcon sx={{ minWidth: 32 }}>
                    <CheckCircleIcon sx={{ color: 'primary.main', fontSize: '1.2rem' }} />
                </ListItemIcon>
                <ListItemText
                    primary={feature}
                    primaryTypographyProps={{
                    variant: 'body2',
                    color: 'text.secondary',
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    }}
                />
                </ListItem>
            ))}
            </List>
        </Box>
      </Box>
    </motion.div>
  );
};

const DetailedServices: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const services = [
    {
      id: 'web',
      title: 'Website & Application Development',
      subtitle: 'Secure, Scalable Digital Solutions',
      description: 'We build high-performance websites and applications using modern technologies, ensuring scalability and long-term reliability.',
      features: [
        'SaaS Application Development',
        'CMS-Based Website Development',
        'E-Commerce Solutions',
        'Custom Web Applications',
        'Mobile App Development',
      ],
      gridArea: isMobile ? 'auto' : '1 / 1 / 3 / 2',
      isLarge: true,
    },
    {
      id: 'ai',
      title: 'AI & Machine Learning',
      subtitle: 'Intelligent Automation',
      description: 'We implement AI and ML solutions to automate processes.',
      features: [
        'Predictive Analytics',
        'Natural Language Processing',
        'Computer Vision',
      ],
      gridArea: isMobile ? 'auto' : '1 / 2 / 2 / 3',
    },
    {
      id: 'cyber',
      title: 'Cybersecurity',
      subtitle: 'Digital Protection',
      description: 'We secure systems, networks, and data through proactive assessments.',
      features: [
        'Security Audits',
        'Penetration Testing',
        'Threat Detection',
        'Compliance Management',
      ],
      gridArea: isMobile ? 'auto' : '2 / 2 / 3 / 3',
      isLarge: true, // Tagging as large content-wise
    },
    {
      id: 'ux',
      title: 'UX & UI Engineering',
      subtitle: 'User-Centered Design',
      description: 'We design intuitive interfaces that enhance usability.',
      features: [
        'User Research & Testing',
        'Interactive Prototyping',
        'Responsive Design Systems',
      ],
      gridArea: isMobile ? 'auto' : '1 / 3 / 2 / 4',
      isLarge: true,
    },
    {
      id: 'marketing',
      title: 'Digital Marketing',
      subtitle: 'Growth Strategies',
      description: 'We execute targeted digital marketing strategies.',
      features: [
        'SEO & Content Strategy',
        'Social Media Marketing',
        'Performance Analytics',
      ],
      gridArea: isMobile ? 'auto' : '2 / 3 / 3 / 4',
    },
  ];

  return (
    <Box id="services" sx={{ py: 20, backgroundColor: '#fcfcfd' }}>
      <Container maxWidth="lg">
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
            <Typography 
                variant="h2" 
                sx={{ 
                    mb: 4, 
                    textAlign: 'center', 
                    color: 'text.primary',
                    fontWeight: 800,
                    letterSpacing: '-0.04em',
                    fontSize: { xs: '2.5rem', md: '3.5rem' }
                }}
            >
              Our Services
            </Typography>
            <Typography 
                variant="h6" 
                sx={{ 
                    mb: 12, 
                    textAlign: 'center', 
                    color: 'text.secondary',
                    maxWidth: '800px',
                    mx: 'auto',
                    fontWeight: 400
                }}
            >
              Comprehensive digital solutions tailored to secure and scale your vision. We combine engineering excellence with strategic insight.
            </Typography>
        </motion.div>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gridAutoRows: isMobile ? 'auto' : 'minmax(450px, auto)',
            gap: 5,
          }}
        >
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default DetailedServices;