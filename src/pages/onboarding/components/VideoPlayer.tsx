import React, { useRef, useCallback } from 'react';
import ReactPlayer from 'react-player';
import { Box, Typography, Button } from '@mui/material';
import { SkipNext } from '@mui/icons-material';
import { useOnboardingContext } from '../context/OnboardingContext';
import { useToast } from '../shared/Toast';
import { DeckKey } from '../types';

interface VideoPlayerProps {
  deckId: DeckKey;
  videoUrl: string;
  isIntro?: boolean;
}

export default function VideoPlayer({ deckId, videoUrl, isIntro = false }: VideoPlayerProps) {
  const { state, dispatch } = useOnboardingContext();
  const { showToast } = useToast();
  const playerRef = useRef<ReactPlayer>(null);

  const handleProgress = useCallback((progress: { played: number }) => {
    // Mark intro as watched when 95% complete
    if (isIntro && !state.introWatched[deckId] && progress.played >= 0.95) {
      dispatch({ type: 'SET_INTRO_WATCHED', payload: { deck: deckId, watched: true } });
    }
  }, [deckId, isIntro, state.introWatched, dispatch]);

  const handleEnded = useCallback(() => {
    if (isIntro) {
      dispatch({ type: 'SET_INTRO_WATCHED', payload: { deck: deckId, watched: true } });
    }
  }, [deckId, isIntro, dispatch]);

  const handleSkip = useCallback(() => {
    if (isIntro) {
      dispatch({ type: 'SET_INTRO_WATCHED', payload: { deck: deckId, watched: true } });
      dispatch({ type: 'SET_CURRENT_STEP', payload: 1 }); // Move to next step after intro
      showToast('Video skipped. Moving to next step.', 'info');
    }
  }, [deckId, isIntro, dispatch, showToast]);

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000',
      }}
    >
      <ReactPlayer
        ref={playerRef}
        url={videoUrl}
        width="100%"
        height="100%"
        controls
        playing={false}
        onProgress={handleProgress}
        onEnded={handleEnded}
        config={{
          file: {
            attributes: {
              preload: 'auto',
              controlsList: 'nodownload noplaybackrate',
              disablePictureInPicture: true,
              playsInline: true,
            },
          },
        }}
      />
      
      {isIntro && (
        <Box
          sx={{
            position: 'absolute',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            color: 'white',
            px: 2,
            py: 1,
            borderRadius: 1,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Typography variant="caption">
            Introductory video for this section
          </Typography>
          <Button
            variant="contained"
            size="small"
            startIcon={<SkipNext />}
            onClick={handleSkip}
            sx={{
              backgroundColor: 'primary.main',
              color: 'primary.contrastText',
              textTransform: 'none',
              fontSize: '0.75rem',
            }}
          >
            Skip Video
          </Button>
        </Box>
      )}
    </Box>
  );
}