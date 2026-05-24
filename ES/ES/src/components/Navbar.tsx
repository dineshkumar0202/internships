// src/components/Navbar.tsx - Exact Interactive Navigation
import React, { useState, useEffect } from 'react';
import {
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
  Container,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Elevate Suite', href: '#home' },
    { label: 'Beyond Brand', href: '#services' },
    { label: 'Opportunities', href: '#opportunities' },
    { label: 'Articles', href: '#blog' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Certificate', href: '#certificate' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ width: 280, background: '#000', height: '100%', p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
        <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              component="a"
              href={item.href}
              onClick={handleDrawerToggle}
              sx={{ py: 2 }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 2000, py: isScrolled ? 1.5 : 3, transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }}>
      <Container maxWidth="lg">
        <motion.div
          animate={{
            width: isScrolled ? 'fit-content' : '100%',
            backgroundColor: isScrolled ? 'rgba(20, 20, 20, 0.85)' : 'transparent',
            borderRadius: isScrolled ? '100px' : '0px',
            border: isScrolled ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid transparent',
            backdropFilter: isScrolled ? 'blur(20px)' : 'blur(0px)',
            boxShadow: isScrolled ? '0 30px 60px rgba(0,0,0,0.5)' : 'none',
          }}
          style={{
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            padding: isScrolled ? '6px' : '0px',
          }}
        >
          {/* Logo / Start Journey variant */}
          <AnimatePresence mode="wait">
            {!isScrolled ? (
               <motion.div
                 key="full-logo"
                 initial={{ opacity: 0, x: -10 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -10 }}
                 style={{ display: 'flex', alignItems: 'center', marginRight: 'auto' }}
               >
                 <Typography
                   component="a"
                   href="#home"
                   sx={{
                     textDecoration: 'none',
                     fontSize: '1.5rem',
                     fontWeight: 800,
                     color: '#ffffff',
                     letterSpacing: '-0.02em',
                   }}
                 >
                   EthicSecur
                 </Typography>
               </motion.div>
            ) : (
                <motion.div
                    key="pill-logo"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    style={{ marginLeft: 6, marginRight: 12 }}
                >
                    <Box
                    component="a"
                    href="#home"
                    sx={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        backgroundColor: '#FF620A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        textDecoration: 'none',
                        transition: 'transform 0.3s ease',
                        '&:hover': { transform: 'scale(1.1)' }
                    }}
                    >
                    <ArrowForwardIcon sx={{ fontSize: '1.1rem' }} />
                    </Box>
                </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Links */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 0, alignItems: 'center', mx: isScrolled ? 0 : 'auto', mr: isScrolled ? 2 : 'auto' }}>
              {navItems.map((item) => (
                <Box 
                  key={item.label} 
                  sx={{ 
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    '&:hover .hover-dot': {
                        opacity: 1,
                        transform: 'translateX(-50%) scale(1)',
                    }
                  }}
                >
                  <Button
                    href={item.href}
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontSize: isScrolled ? '12px' : '0.9rem',
                      fontWeight: 500,
                      textTransform: 'none',
                      px: isScrolled ? 1.8 : 2.2,
                      py: 1.5,
                      minWidth: 'auto',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        color: '#ffffff',
                        backgroundColor: 'transparent',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                  {/* Hover Dot - Orange crisp dot centered underneath */}
                  <Box
                    className="hover-dot"
                    sx={{
                      position: 'absolute',
                      bottom: isScrolled ? 8 : 10, // Adjusted bottom for visibility
                      left: '50%',
                      transform: 'translateX(-50%) scale(0)',
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: '#FF620A',
                      opacity: 0,
                      transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                      pointerEvents: 'none',
                      boxShadow: '0 0 10px rgba(255, 98, 10, 0.6)',
                      zIndex: 10,
                    }}
                  />
                </Box>
              ))}
            </Box>
          )}

          {/* Let's Talk Button */}
          {!isMobile && (
            <Button
              variant="contained"
              sx={{
                borderRadius: '100px',
                fontWeight: 700,
                fontSize: isScrolled ? '12px' : '0.95rem',
                px: isScrolled ? 3 : 4,
                py: isScrolled ? 1 : 1.3,
                backgroundColor: isScrolled ? '#ffffff' : '#FF620A',
                color: isScrolled ? '#000000' : '#ffffff',
                textTransform: 'none',
                boxShadow: isScrolled ? 'none' : '0 10px 25px rgba(255, 98, 10, 0.3)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  backgroundColor: isScrolled ? 'rgba(255,255,255,0.95)' : '#e55a09',
                  transform: 'scale(1.05)',
                  boxShadow: isScrolled ? '0 0 20px rgba(255,255,255,0.4)' : '0 15px 30px rgba(255, 98, 10, 0.4)',
                },
              }}
            >
              Let's Talk
            </Button>
          )}

          {isMobile && (
            <Box sx={{ ml: 'auto' }}>
              <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
                <MenuIcon />
              </IconButton>
            </Box>
          )}
        </motion.div>
      </Container>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          '& .MuiDrawer-paper': {
            backgroundColor: '#000',
            width: 280,
          },
        }}
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Navbar;