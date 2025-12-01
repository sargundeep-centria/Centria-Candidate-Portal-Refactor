import React, { useState } from 'react';
import { Box, Button, Slider, FormControlLabel, Checkbox, Typography, LinearProgress } from '@mui/material';
import { Phone, PhoneDisabled, Mic, MicOff } from '@mui/icons-material';
import { useVapi } from '../hooks/useVapi';

export default function VoiceControls() {
  const { isConnected, isMuted, micLevel, startAssistant, stopAssistant, toggleMute } = useVapi();
  const [playbackVolume, setPlaybackVolume] = useState(200);
  const [loudnessBoost, setLoudnessBoost] = useState(true);

  const handleConnect = async () => {
    try {
      await startAssistant('beforeVideos', 'User started onboarding. Provide greeting and overview before intro videos.');
    } catch (error) {
      console.error('Failed to connect to assistant:', error);
    }
  };

  const handleDisconnect = () => {
    stopAssistant();
  };

  const handleMute = () => {
    toggleMute();
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* Connection Controls */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button
          variant="contained"
          startIcon={<Phone />}
          onClick={handleConnect}
          disabled={isConnected}
          sx={{ textTransform: 'none', fontWeight: 600 }}
        >
          Connect
        </Button>
        
        <Button
          variant="outlined"
          startIcon={isMuted ? <MicOff /> : <Mic />}
          onClick={handleMute}
          disabled={!isConnected}
          sx={{ 
            textTransform: 'none', 
            fontWeight: 600,
            color: isMuted ? 'warning.main' : 'text.primary',
            borderColor: isMuted ? 'warning.main' : 'divider',
          }}
        >
          {isMuted ? 'Unmute' : 'Mute'}
        </Button>
        
        <Button
          variant="outlined"
          startIcon={<PhoneDisabled />}
          onClick={handleDisconnect}
          disabled={!isConnected}
          sx={{ 
            textTransform: 'none', 
            fontWeight: 600,
            color: 'error.main',
            borderColor: 'error.main',
          }}
        >
          End
        </Button>
      </Box>

      {/* Microphone Level */}
      <Box>
        <Typography variant="body2" gutterBottom>
          Mic level
        </Typography>
        <LinearProgress
          variant="determinate"
          value={micLevel}
          sx={{
            height: 6,
            borderRadius: 3,
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            '& .MuiLinearProgress-bar': {
              borderRadius: 3,
              backgroundColor: micLevel > 80 ? 'error.main' : 'primary.main',
            },
          }}
        />
      </Box>

      {/* Audio Controls */}
      <Box>
        <Typography variant="body2" gutterBottom>
          Playback volume
        </Typography>
        <Slider
          value={playbackVolume}
          onChange={(_: Event, value: number | number[]) => setPlaybackVolume(value as number)}
          min={0}
          max={400}
          step={10}
          valueLabelDisplay="auto"
          valueLabelFormat={(value: number) => `${value}%`}
          sx={{ mb: 1 }}
        />
        
        <FormControlLabel
          control={
            <Checkbox
              checked={loudnessBoost}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLoudnessBoost(e.target.checked)}
              size="small"
            />
          }
          label="Loudness boost"
          sx={{ color: 'text.secondary' }}
        />
      </Box>
    </Box>
  );
}