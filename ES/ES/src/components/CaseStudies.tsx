// src/components/CaseStudies.tsx - Animated Testimonials
import React from 'react';
import { Container, Grid, Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { motion } from 'framer-motion';

interface TestimonialProps {
  company: string;
  quote: string;
  logoColor: string;
  index: number;
}

const TestimonialCard: React.FC<TestimonialProps> = ({ company, quote, logoColor, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card
        sx={{
          height: '100%',
          borderRadius: '32px',
          border: '1px solid',
          borderColor: 'rgba(0,0,0,0.05)',
          backgroundColor: '#ffffff',
          transition: 'all 0.4s ease',
          '&:hover': {
            transform: 'translateY(-8px) scale(1.02)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
            borderColor: 'primary.main',
          },
        }}
      >
        <CardContent sx={{ p: 5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar
              sx={{
                bgcolor: logoColor,
                width: 56,
                height: 56,
                mr: 2,
                fontSize: '1.2rem',
                fontWeight: 700,
                boxShadow: `0 8px 16px ${logoColor}44`
              }}
            >
              {company.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.02em' }}>
                {company}
              </Typography>
            </Box>
          </Box>
          <FormatQuoteIcon
            sx={{
              color: 'primary.main',
              fontSize: '3rem',
              mb: 2,
              opacity: 0.2,
            }}
          />
          <Typography variant="body1" color="text.secondary" sx={{ fontStyle: 'italic', lineHeight: 1.8, fontSize: '1.05rem' }}>
            "{quote}"
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const CaseStudies: React.FC = () => {
  const testimonials = [
    {
      company: 'ZEROTWOFOUR Motorsport',
      quote: 'A fast, scalable website that perfectly represents our brand while delivering exceptional performance under heavy traffic conditions.',
      logoColor: '#ef4444',
    },
    {
      company: 'Trikut Info Tech',
      quote: 'Reliable web development services that transformed our online presence with a secure, high-performance platform for our enterprise needs.',
      logoColor: '#3b82f6',
    },
    {
      company: 'MAAC Salem',
      quote: 'Reliable website development that enhanced our student engagement and streamlined our course management processes effectively.',
      logoColor: '#8b5cf6',
    },
  ];

  return (
    <Box id="case-studies" sx={{ py: 15, backgroundColor: '#fcfcfd' }}>
      <Container maxWidth="lg">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <Typography variant="h2" sx={{ mb: 10, textAlign: 'center', fontWeight: 800, letterSpacing: '-0.04em' }}>
              Multi-Region Clients
            </Typography>
        </motion.div>
        
        <Grid container spacing={4}>
          {testimonials.map((testimonial, index) => (
            <Grid key={index} size={{ xs: 12, md: 4 }}>
              <TestimonialCard {...testimonial} index={index} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CaseStudies;