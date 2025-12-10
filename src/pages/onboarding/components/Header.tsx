import React from 'react';
import { AppBar, Toolbar, Box, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CircleIcon from '@mui/icons-material/Circle';
import { useOnboardingContext } from '../context/OnboardingContext';
import logo from '../../../assets/centria-logo.png';

// Stepper steps configuration
const STEPS = [
  { id: 'deck1', label: 'Kronos/I-9 Completion' },
  { id: 'deck2', label: 'Availability & Preferences' },
  { id: 'deck3', label: 'Schedule I-9 Call' },
];

export default function Header() {
  const { state } = useOnboardingContext();

  const getStepStatus = (stepId: string) => {
    // Current deck logic
    if (state.currentDeck === stepId) return 'active';

    // Completed logic
    const deckInfo = state.deckState[stepId as keyof typeof state.deckState];
    if (deckInfo?.completed) return 'completed';

    // Check if passed based on index
    const currentIndex = STEPS.findIndex(s => s.id === state.currentDeck);
    const stepIndex = STEPS.findIndex(s => s.id === stepId);

    if (stepIndex < currentIndex) return 'completed';

    return 'pending';
  };

  return (
    <AppBar position="static" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'white', color: 'text.primary' }}>
      <Toolbar sx={{ minHeight: '64px!important', display: 'flex', alignItems: 'center' }}>
        {/* Brand/Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', mr: 4 }}>
          <img src={logo} alt="Centria Autism" style={{ height: 40 }} />
        </Box>

        {/* Stepper */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {STEPS.map((step, index) => {
            const status = getStepStatus(step.id);
            const isCompleted = status === 'completed';
            const isActive = status === 'active';

            return (
              <React.Fragment key={step.id}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {(isCompleted || isActive) ? (
                    <CheckCircleIcon color="success" sx={{ fontSize: 24 }} />
                  ) : (
                    <CircleIcon sx={{ fontSize: 24, color: '#f5f5f5' }} />
                  )}
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: isActive ? 600 : 400,
                      color: isActive || isCompleted ? 'text.primary' : 'text.secondary'
                    }}
                  >
                    {step.label}
                  </Typography>
                </Box>
                {/* Divider Line */}
                {index < STEPS.length - 1 && (
                  <Box sx={{ width: 40, height: 2, bgcolor: '#e0e0e0', mx: 1 }} />
                )}
              </React.Fragment>
            );
          })}
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Menu/More Icon */}
        <Box sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 'bold', fontSize: 24 }}>
          ⋮
        </Box>
      </Toolbar>
    </AppBar>
  );
}
