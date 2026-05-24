// src/components/BlogSection.tsx - Animated Blog Section
import React from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Button,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { motion } from 'framer-motion';

interface BlogPostProps {
  date: string;
  category: string;
  title: string;
  description: string;
  imageColor: string;
  index: number;
}

const BlogPostCard: React.FC<BlogPostProps> = ({
  date,
  category,
  title,
  description,
  imageColor,
  index,
}) => {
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
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '32px',
          border: '1px solid',
          borderColor: 'rgba(0,0,0,0.06)',
          overflow: 'hidden',
          transition: 'all 0.4s ease',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 30px 60px -12px rgba(0,0,0,0.1)',
            borderColor: 'primary.main',
          },
        }}
      >
        <CardMedia
          sx={{
            height: 220,
            background: imageColor,
            position: 'relative',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 20,
              left: 20,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(8px)',
              borderRadius: '12px',
              px: 2,
              py: 0.8,
            }}
          >
            <Typography variant="caption" sx={{ color: '#ffffff', fontWeight: 600 }}>
              {date}
            </Typography>
          </Box>
        </CardMedia>
        <CardContent sx={{ flexGrow: 1, p: 4 }}>
          <Chip
            label={category}
            size="small"
            sx={{
              backgroundColor: 'rgba(255, 98, 10, 0.1)',
              color: 'primary.main',
              mb: 2,
              fontWeight: 600,
              borderRadius: '8px',
            }}
          />
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, fontSize: '1.4rem', letterSpacing: '-0.02em' }}>
            {title}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6, fontSize: '0.95rem' }}>
            {description}
          </Typography>
          <Button
            endIcon={<ArrowForwardIcon />}
            sx={{
              color: 'primary.main',
              fontWeight: 700,
              px: 0,
              '&:hover': {
                backgroundColor: 'transparent',
                textDecoration: 'underline',
              },
            }}
          >
            Read More
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const BlogSection: React.FC = () => {
  const blogPosts = [
    {
      date: 'Nov 24, 2023',
      category: 'UX Design',
      title: 'The UX Revolution: Shaping Digital Experiences',
      description: 'How modern UX design principles are transforming user engagement and business outcomes.',
      imageColor: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
    },
    {
      date: 'Oct 15, 2023',
      category: 'Cybersecurity',
      title: 'Zero Trust Architecture: The Future of Security',
      description: 'Implementing Zero Trust principles to protect against modern cyber threats.',
      imageColor: 'linear-gradient(135deg, #10b981 0%, #0d9488 100%)',
    },
    {
      date: 'Sep 8, 2023',
      category: 'Development',
      title: 'Modern Web Architecture Best Practices',
      description: 'Building scalable, maintainable web applications with modern frameworks.',
      imageColor: 'linear-gradient(135deg, #FF620A 0%, #e55a09 100%)',
    },
  ];

  return (
    <Box id="blog" sx={{ py: 15, backgroundColor: '#ffffff' }}>
      <Container maxWidth="lg">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <Box sx={{ textAlign: 'center', mb: 10 }}>
            <Typography variant="h2" sx={{ mb: 3, fontWeight: 800, letterSpacing: '-0.04em' }}>
                News Articles
            </Typography>
            <Typography variant="h6" sx={{ color: 'text.secondary', maxWidth: '600px', mx: 'auto' }}>
                Stay informed with the latest guides, industry news, and strategic updates.
            </Typography>
            </Box>
        </motion.div>
        
        <Grid container spacing={4}>
          {blogPosts.map((post, index) => (
            <Grid key={index} size={{ xs: 12, md: 4 }}>
              <BlogPostCard {...post} index={index} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default BlogSection;