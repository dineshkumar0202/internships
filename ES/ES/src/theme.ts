// src/theme.ts - Fixed Theme Configuration
import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import '@fontsource/manrope/300.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';

// Framer Site Design Tokens
// Primary Orange: #FF620A
// Backgrounds: Dark Hero (#020617), Light Content (#FFFFFF)

let theme = createTheme({
  typography: {
    fontFamily: '"Manrope", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
      lineHeight: 1.1,
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
    },
    h3: {
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
    body1: {
      lineHeight: 1.6,
    }
  },
  palette: {
    primary: {
      main: '#FF620A', // Vibrant Orange from framer
      light: '#FF8542',
      dark: '#CC4E08',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#1e293b',
      light: '#334155',
      dark: '#0f172a',
      contrastText: '#ffffff',
    },
    background: {
      default: '#ffffff', // Overall light mode for content
      paper: '#f8fafc',   // Slightly off-white for cards
    },
    text: {
      primary: '#0f172a', // Dark slate for light mode text
      secondary: '#64748b',
    },
    mode: 'light', // Default to light, but we will override for Hero
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          boxShadow: '0px 4px 6px -1px rgba(0, 0, 0, 0.05), 0px 2px 4px -1px rgba(0, 0, 0, 0.03)',
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;