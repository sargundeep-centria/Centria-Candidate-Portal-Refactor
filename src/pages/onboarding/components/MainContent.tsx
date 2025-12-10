import React from 'react';
import { Box } from '@mui/material';
import { useOnboardingContext } from '../context/OnboardingContext';
import { DECK_CONFIGS } from '../constants';
import VoicePanel from './VoicePanel';
import VideoPanel from './VideoPanel';
import TaskContainer from './tasks/TaskContainer';

export default function MainContent() {
  const { state } = useOnboardingContext();

  // Logic: Step 0 is usually the video intro
  // So if step == 0, we show 2 columns: Bot (Left) | Video (Right)
  // If step > 0, we show 3 columns: Bot (Left) | Task (Center) | Video (Right)

  const currentDeckConfig = DECK_CONFIGS.find(d => d.id === state.currentDeck);
  const isIntro = currentDeckConfig?.steps[state.currentStep]?.isIntro || false;

  const isVideoMode = isIntro; // 2-column mode

  return (
    <Box sx={{ display: 'flex', flex: 1, height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      {/* Column 1: Bot / Voice Panel */}
      <Box
        sx={{
          width: isVideoMode ? '30%' : '25%',
          borderRight: 1,
          borderColor: 'divider',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: '#1a1d21', // Dark background for bot panel
          color: 'white'      // Light text
        }}
      >
        <VoicePanel />
      </Box>

      {/* Column 2: Task Content (Only visible in 3-column mode) */}
      {!isVideoMode && (
        <Box
          sx={{
            width: '40%',
            borderRight: 1,
            borderColor: 'divider',
            display: 'flex',
            flexDirection: 'column',
            bgcolor: 'background.default'
          }}
        >
          <TaskContainer />
        </Box>
      )}

      {/* Column 3 (or 2): Video Panel */}
      <Box sx={{ width: isVideoMode ? '70%' : '35%', bgcolor: 'black' }}>
        <VideoPanel />
      </Box>
    </Box>
  );
}
