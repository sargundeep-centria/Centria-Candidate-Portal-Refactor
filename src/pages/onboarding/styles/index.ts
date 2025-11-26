import { createTheme, ThemeOptions } from '@mui/material/styles';

// Centria Brand Colors
export const centriaColors = {
  // Primary Brand Colors
  centriaBlue: '#0066CC',     // Primary blue
  centriaNavy: '#003366',     // Dark navy
  centriaLightBlue: '#E6F3FF', // Light blue background
  
  // Secondary Colors
  centriaGreen: '#00B359',    // Success/positive actions
  centriaOrange: '#FF6B35',   // Warning/attention
  centriaGray: '#666666',     // Secondary text
  centriaLightGray: '#F5F5F5', // Background panels
  
  // Neutral Colors
  white: '#FFFFFF',
  nearWhite: '#FAFAFA',
  lightGray: '#E0E0E0',
  mediumGray: '#BDBDBD',
  darkGray: '#424242',
  charcoal: '#212121',
};

const themeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    background: {
      default: centriaColors.nearWhite,
      paper: centriaColors.white,
    },
    primary: {
      main: centriaColors.centriaBlue,
      dark: centriaColors.centriaNavy,
      light: centriaColors.centriaLightBlue,
      contrastText: centriaColors.white,
    },
    secondary: {
      main: centriaColors.centriaGreen,
      contrastText: centriaColors.white,
    },
    warning: {
      main: centriaColors.centriaOrange,
      contrastText: centriaColors.white,
    },
    error: {
      main: '#D32F2F',
      contrastText: centriaColors.white,
    },
    success: {
      main: centriaColors.centriaGreen,
      contrastText: centriaColors.white,
    },
    text: {
      primary: centriaColors.charcoal,
      secondary: centriaColors.centriaGray,
    },
    divider: centriaColors.lightGray,
  },
  typography: {
    // Centria brand typography - Avenir as primary with professional fallbacks
    fontFamily: '"Avenir Next", "Avenir", "Helvetica Neue", "Work Sans", "Helvetica", Arial, sans-serif',
    h1: {
      fontSize: '2rem',
      fontWeight: 700,
      letterSpacing: '-0.01562em',
      color: centriaColors.centriaNavy,
    },
    h2: {
      fontSize: '1.5rem',
      fontWeight: 600,
      letterSpacing: '-0.00833em',
      color: centriaColors.centriaNavy,
    },
    h3: {
      fontSize: '1.25rem',
      fontWeight: 600,
      letterSpacing: '0em',
      color: centriaColors.centriaNavy,
    },
    h4: {
      fontSize: '1.125rem',
      fontWeight: 600,
      letterSpacing: '0.00735em',
      color: centriaColors.centriaNavy,
    },
    h5: {
      fontSize: '1rem',
      fontWeight: 600,
      letterSpacing: '0em',
      color: centriaColors.centriaNavy,
    },
    h6: {
      fontSize: '0.875rem',
      fontWeight: 600,
      letterSpacing: '0.0075em',
      color: centriaColors.centriaNavy,
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
      letterSpacing: '0.00938em',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
      letterSpacing: '0.01071em',
      lineHeight: 1.43,
    },
    button: {
      fontSize: '0.875rem',
      fontWeight: 600,
      letterSpacing: '0.02857em',
      textTransform: 'none',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: '6px',
          padding: '8px 16px',
          fontSize: '0.875rem',
        },
        contained: {
          boxShadow: '0 2px 4px rgba(0, 102, 204, 0.2)',
          '&:hover': {
            boxShadow: '0 4px 8px rgba(0, 102, 204, 0.3)',
          },
        },
        outlined: {
          borderWidth: '2px',
          '&:hover': {
            borderWidth: '2px',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: centriaColors.white,
          border: `1px solid ${centriaColors.lightGray}`,
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: centriaColors.white,
          color: centriaColors.centriaNavy,
          borderBottom: `1px solid ${centriaColors.lightGray}`,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          border: `1px solid ${centriaColors.lightGray}`,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          fontWeight: 500,
        },
        outlined: {
          borderWidth: '2px',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '6px',
          },
        },
      },
    },
  },
};

const theme = createTheme(themeOptions);

export default theme;