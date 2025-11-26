import React from 'react';
import { Box } from '@mui/material';
import DeckPresentation from './deck/DeckPresentation';
import VoicePanel from './VoicePanel';

export default function MainContent() {
  return (
    <Box sx={{ display: 'flex', flex: 1, height: 'calc(100vh - 64px)' }}>
      <Box 
        sx={{ 
          width: '60%', 
          borderRight: 1, 
          borderColor: 'divider',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <DeckPresentation />
      </Box>
      <Box sx={{ width: '40%' }}>
        <VoicePanel />
      </Box>
    </Box>
  );
}