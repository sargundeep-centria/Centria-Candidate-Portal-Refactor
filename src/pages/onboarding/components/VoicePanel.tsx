import React from 'react';
import { Box, Typography } from '@mui/material';
import VoiceControls from './VoiceControls';
import Transcript from './Transcript';

export default function VoicePanel() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        p: 2.5,
      }}
    >
      <Typography variant="h5" component="h2" gutterBottom>
        Voice Agent
      </Typography>
      
      <Typography variant="body2" color="text.secondary" paragraph>
        Please click Connect to start the call
      </Typography>
      
      <VoiceControls />
      
      <Box sx={{ mt: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h6" component="h3" gutterBottom>
          Transcript / Messages
        </Typography>
        <Transcript />
      </Box>
    </Box>
  );
}