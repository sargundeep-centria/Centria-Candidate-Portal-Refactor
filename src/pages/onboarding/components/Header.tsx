import React from 'react';
import { AppBar, Toolbar, Typography, Chip, Box } from '@mui/material';
import { useOnboardingContext } from '../context/OnboardingContext';
import { AGENT_LABELS } from '../constants';

export default function Header() {
  const { state } = useOnboardingContext();

  const getAgentLabel = () => {
    if (!state.activeAgentPhase) {
      return 'Agent: (not connected)';
    }
    return `Agent: ${AGENT_LABELS[state.activeAgentPhase]} (${state.activeAgentPhase})`;
  };

  return (
    <AppBar position="static" elevation={0}>
      <Toolbar>
        <Typography variant="h1" component="h1" sx={{ flexGrow: 1 }}>
          Oliver - Onboarding and Kickoff bot
        </Typography>
        <Box>
          <Chip 
            label={getAgentLabel()}
            variant="outlined"
            size="small"
            sx={{
              color: 'text.secondary',
              borderColor: 'divider',
            }}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}