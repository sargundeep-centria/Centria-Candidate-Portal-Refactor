import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { useOnboardingContext } from '../context/OnboardingContext';

export default function LandingPage() {
  const { dispatch } = useOnboardingContext();

  const handleStart = () => {
    dispatch({ type: 'HIDE_LANDING' });
  };

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: 'center',
            px: 4,
            py: 6,
          }}
        >
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 3,
            }}
          >
            Welcome to The Onboarding Call with Oliver
          </Typography>
          
          <Typography 
            variant="h6" 
            color="text.secondary" 
            paragraph
            sx={{
              mb: 4,
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            Get set up quickly with guided steps and a live voice assistant.
          </Typography>
          
          <Button
            variant="contained"
            size="large"
            onClick={handleStart}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 600,
            }}
          >
            Start & Connect
          </Button>
        </Box>
      </Container>
    </Box>
  );
}