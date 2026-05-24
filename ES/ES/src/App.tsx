// src/App.tsx - Main Application Component
import React from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from './theme';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CoreFeatures from './components/CoreFeatures';
import DetailedServices from './components/DetailedServices';
import VisionSection from './components/VisionSection';
import CaseStudies from './components/CaseStudies';
import BlogSection from './components/BlogSection';
import FAQSection from './components/FAQSection';
import Marquee from './components/Marquee';
import Footer from './components/Footer';

const App: React.FC = () => {
  React.useEffect(() => {
    const killInjectedGlow = () => {
      // Target the host and the breathing animation class
      const host = document.getElementById('preact-border-shadow-host');
      if (host) host.style.display = 'none';
      
      document.querySelectorAll('.animate-breathing').forEach(el => {
        (el as HTMLElement).style.display = 'none';
        (el as HTMLElement).style.opacity = '0';
      });
    };
    
    killInjectedGlow();
    const interval = setInterval(killInjectedGlow, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
        <Navbar />
        <HeroSection />
        <CoreFeatures />
        <DetailedServices />
        <VisionSection />
        <CaseStudies />
        <BlogSection />
        <FAQSection />
        <Marquee />
        <Footer />
      </Box>
    </ThemeProvider>
  );
};

export default App;