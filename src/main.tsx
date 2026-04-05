import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const cyberTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#66fcf1',
    },
    secondary: {
      main: '#ff007f',
    },
    background: {
      default: '#0b0c10',
      paper: '#1f2833',
    },
    text: {
      primary: '#edf5e1',
      secondary: '#45a29e',
    },
  },
  typography: {
    fontFamily: '"Rajdhani", sans-serif',
    h6: {
      fontFamily: '"Orbitron", sans-serif',
      fontWeight: 700,
      letterSpacing: '1px',
    },
    button: {
      fontFamily: '"Orbitron", sans-serif',
      fontWeight: 600,
      letterSpacing: '2px',
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          border: '1px solid #66fcf1',
          textTransform: 'uppercase',
          boxShadow: '0 0 5px #66fcf1',
          '&:hover': {
            boxShadow: '0 0 15px #66fcf1, 0 0 25px #66fcf1',
            backgroundColor: 'rgba(102, 252, 241, 0.1)',
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          border: '1px solid #45a29e',
          backgroundColor: 'rgba(31, 40, 51, 0.8)',
          backdropFilter: 'blur(10px)',
        }
      }
    }
  }
});

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <ThemeProvider theme={cyberTheme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);