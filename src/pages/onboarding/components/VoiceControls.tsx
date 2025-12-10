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
        <Typography variant="body2" gutterBottom sx={{ color: 'grey.400' }}>
          Mic level
        </Typography>
        <LinearProgress
          variant="determinate"
          value={micLevel}
          sx={{
            height: 4,
            borderRadius: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            '& .MuiLinearProgress-bar': {
              borderRadius: 2,
              backgroundColor: micLevel > 80 ? 'error.main' : 'primary.main',
            },
          }}
        />
      </Box>

      {/* Audio Controls */}
      <Box>
        <Typography variant="body2" gutterBottom sx={{ color: 'grey.400' }}>
          Playback volume
        </Typography>
        <Slider
          value={playbackVolume}
          onChange={(_: Event, value: number | number[]) => setPlaybackVolume(value as number)}
          min={0}
          max={400}
          step={10}
          sx={{ mb: 1, color: 'primary.main' }}
        />

        <FormControlLabel
          control={
            <Checkbox
              checked={loudnessBoost}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLoudnessBoost(e.target.checked)}
              size="small"
              sx={{ color: 'grey.500', '&.Mui-checked': { color: 'primary.main' } }}
            />
          }
          label="Loudness boost"
          sx={{ color: 'grey.400' }}
        />
      </Box>
    </Box>
  );
}