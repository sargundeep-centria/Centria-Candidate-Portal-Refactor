import React from 'react';
import { Box } from '@mui/material';
import { useOnboardingContext } from '../context/OnboardingContext';
import { DECK_CONFIGS } from '../constants';
import VideoPlayer from './VideoPlayer';

export default function VideoPanel() {
    const { state } = useOnboardingContext();
    const currentDeckConfig = DECK_CONFIGS.find(d => d.id === state.currentDeck);

    if (!currentDeckConfig) return null;

    return (
        <Box sx={{
            flex: 1,
            bgcolor: 'black',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderLeft: 1,
            borderColor: 'divider',
            height: '100%',
            position: 'relative'
        }}>
            <VideoPlayer
                deckId={state.currentDeck}
                videoUrl={currentDeckConfig.videoUrl}
                isIntro={true} // Always treat as video player in this panel
            // You might want to pass different props based on whether it is actually the intro step or just replaying the video
            />
        </Box>
    );
}
