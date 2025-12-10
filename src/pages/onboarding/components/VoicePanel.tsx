import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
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
        bgcolor: '#1a1d21', // Explicit dark background
        color: 'white',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <Avatar sx={{ bgcolor: 'white', color: '#1a1d21' }}>
          <SmartToyIcon />
        </Avatar>
        <Box>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
            Voice Agent
          </Typography>
          <Typography variant="caption" sx={{ color: 'grey.500' }}>
            Online
          </Typography>
        </Box>
      </Box>

      <Typography variant="body2" sx={{ color: 'grey.400', mb: 3 }}>
        Please click Connect to start the call
      </Typography>

      <VoiceControls />

      <Box sx={{ mt: 3, flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {/* <Typography variant="h6" component="h3" gutterBottom>
          Transcript / Messages
        </Typography> */}
        {/* Hiding title to match design cleaner look */}
        <Transcript />
      </Box>
    </Box>
  );
}