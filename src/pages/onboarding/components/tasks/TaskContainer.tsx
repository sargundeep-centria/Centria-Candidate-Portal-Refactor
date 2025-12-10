import React from 'react';
import { Box, Typography } from '@mui/material';
import { useOnboardingContext } from '../../context/OnboardingContext';
import KronosLogin from './KronosLogin';
import AvailabilityPreferences from './AvailabilityPreferences';

export default function TaskContainer() {
    const { state } = useOnboardingContext();

    // Basic logic to switch content based on Deck
    // deck1 -> Kronos Login (Step 2 and 3 usually, but simplifed to show when not intro)
    // deck2 -> Availability (Step 1+)

    const renderContent = () => {
        switch (state.currentDeck) {
            case 'deck1':
                return <KronosLogin />;
            case 'deck2':
                return <AvailabilityPreferences />;
            case 'deck3':
                // For deck3 schedule, we might show a placeholder or Calendly
                return (
                    <Box sx={{ p: 4 }}>
                        <Typography variant="h5">Schedule Call</Typography>
                        <Typography sx={{ mt: 2 }}>Please schedule your verification call.</Typography>
                    </Box>
                );
            default:
                return <Box>Unknown Task</Box>;
        }
    };

    return (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', bgcolor: 'background.paper', overflow: 'hidden' }}>
            {renderContent()}
        </Box>
    );
}
