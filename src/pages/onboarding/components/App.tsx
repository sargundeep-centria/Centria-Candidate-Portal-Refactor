import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { OnboardingProvider } from '../context/OnboardingContext';
import { ToastProvider, useToast } from '../shared/Toast';
import LandingPage from './LandingPage';
import Header from './Header';
import MainContent from './MainContent';
import { useOnboardingContext } from '../context/OnboardingContext';

function AppContent() {
  const { state, dispatch } = useOnboardingContext();
  const { showToast } = useToast();

  // Check I-9 status when app starts
  useEffect(() => {
    const checkI9Status = async () => {
      // Only check if we're on deck1 and landing is hidden
      if (state.isLandingVisible || state.currentDeck !== 'deck1') {
        return;
      }

      try {
        console.log('[I-9] Checking I-9 status...');
        const response = await fetch('/api/i9-status');

        if (!response.ok) {
          console.error('[I-9] Failed to fetch I-9 status:', response.statusText);
          return;
        }

        const i9Status = await response.json();

        if (i9Status && i9Status.completed) {
          console.log('[I-9] I-9 is completed, skipping to Tech Connect (deck 2)');
          showToast('I-9 already completed. Proceeding to Tech Connect section...', 'info');

          // Mark deck 1 as complete and watched
          dispatch({ type: 'COMPLETE_DECK', payload: 'deck1' });
          dispatch({ type: 'SET_INTRO_WATCHED', payload: { deck: 'deck1', watched: true } });

          // Switch to deck 2 after a short delay
          setTimeout(() => {
            dispatch({ type: 'SET_CURRENT_DECK', payload: 'deck2' });
            showToast('Welcome to Tech Connect!', 'success');
          }, 1500);
        } else {
          console.log('[I-9] I-9 not completed, starting with deck 1');
        }
      } catch (err) {
        console.error('[I-9] Failed to check I-9 status:', err);
        // Continue with normal flow if API fails
      }
    };

    checkI9Status();
  }, [state.isLandingVisible, state.currentDeck, dispatch, showToast]);

  if (state.isLandingVisible) {
    return (
      <Box sx={{ height: '100vh', width: '100vw', overflow: 'hidden', position: 'fixed', top: 0, left: 0, zIndex: 9999 }}>
        <LandingPage />
      </Box>
    );
  }

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Header />
      <MainContent />
    </Box>
  );
}

function App() {
  return (
    <OnboardingProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </OnboardingProvider>
  );
}

export default App;