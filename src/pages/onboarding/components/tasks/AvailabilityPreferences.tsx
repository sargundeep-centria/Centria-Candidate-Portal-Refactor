import React, { useState } from 'react';
import { Box, Typography, Button, Checkbox, FormControlLabel, FormGroup, Switch, Grid, TextField } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { useOnboardingContext } from '../../context/OnboardingContext';

export default function AvailabilityPreferences() {
    const { dispatch } = useOnboardingContext();
    const [step, setStep] = useState<'grid' | 'form'>('grid');

    const handleNext = () => {
        if (step === 'grid') {
            setStep('form');
        } else {
            // Complete this entire section
            dispatch({ type: 'COMPLETE_DECK', payload: 'deck2' });
            // Logic to move to next would be handled by parent or context
        }
    };

    const renderGrid = () => (
        <Box sx={{ p: 4, width: '100%', maxWidth: 800 }}>
            <Typography variant="h5" sx={{ mb: 3 }}>Availability & Preferences</Typography>
            <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
                The Confirm Availability page will be similar to the Tech Connect functionality. The idea is that all the fields are pre-populated and the user will click the hours that are UNAVAILABLE to work.
            </Typography>

            {/* Simplified Grid Mockup */}
            <Box sx={{ display: 'grid', gridTemplateColumns: 'min-content repeat(6, 1fr)', gap: '1px', bgcolor: 'divider', border: '1px solid', borderColor: 'divider' }}>
                {/* Header */}
                <Box sx={{ bgcolor: 'background.paper', p: 1 }}></Box>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <Box key={day} sx={{ bgcolor: 'background.paper', p: 1, textAlign: 'center', fontWeight: 'bold' }}>{day}</Box>
                ))}

                {/* Rows */}
                {['8:00\n9:00', '9:00\n10:00', '10:00\n11:00', '11:00\n12:00'].map((time, i) => (
                    <React.Fragment key={i}>
                        <Box sx={{ bgcolor: '#f0f4f8', p: 1, whiteSpace: 'pre-line', fontSize: '0.75rem', textAlign: 'center' }}>{time}</Box>
                        {[0, 1, 2, 3, 4, 5].map(col => (
                            <Box key={`${i}-${col}`} sx={{ bgcolor: (col + i) % 2 === 0 ? '#1976d2' : '#e3f2fd', p: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {(col + i) % 2 === 0 && <CheckIcon sx={{ color: 'white' }} />}
                            </Box>
                        ))}
                    </React.Fragment>
                ))}
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
                <Button onClick={handleNext} endIcon={<span>&gt;</span>} sx={{ textTransform: 'none' }}> Next </Button>
            </Box>
        </Box>
    );

    const renderForm = () => (
        <Box sx={{ p: 4, width: '100%', maxWidth: 800 }}>
            <Typography variant="h5" sx={{ mb: 3 }}>Availability & Preferences</Typography>
            <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
                Understanding your preferences helps us to connect you with jobs that align with your needs and comfort level.
            </Typography>

            <FormGroup sx={{ gap: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                        <Typography variant="body1">How many hours do you prefer to work per week?</Typography>
                        <Typography variant="caption" color="text.secondary">Note: this is for reference and not guaranteed...</Typography>
                    </Box>
                    <TextField size="small" sx={{ width: 80 }} />
                </Box>

                <FormControlLabel control={<Switch />} label="I am comfortable working at a local center" labelPlacement="start" sx={{ justifyContent: 'space-between', ml: 0 }} />
                <FormControlLabel control={<Switch defaultChecked />} label="I am comfortable working in a client's home" labelPlacement="start" sx={{ justifyContent: 'space-between', ml: 0 }} />
                <FormControlLabel control={<Switch />} label="Avoid homes with dogs" labelPlacement="start" sx={{ justifyContent: 'space-between', ml: 0 }} />
                <FormControlLabel control={<Switch />} label="Avoid homes with cats" labelPlacement="start" sx={{ justifyContent: 'space-between', ml: 0 }} />
                <FormControlLabel control={<Switch />} label="Avoid smoking households" labelPlacement="start" sx={{ justifyContent: 'space-between', ml: 0 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                    <Typography>Time willing to travel (in Minutes)</Typography>
                    <TextField size="small" sx={{ width: 80 }} />
                </Box>

                <FormControlLabel control={<Switch />} label="Are you willing to transport a child?" labelPlacement="start" sx={{ justifyContent: 'space-between', ml: 0 }} />

                <Box sx={{ mt: 2 }}>
                    <Typography sx={{ mb: 1 }}>Language Spoken</Typography>
                    <Grid container spacing={2}>
                        <Grid item xs={4}><FormControlLabel control={<Checkbox />} label="English" /></Grid>
                        <Grid item xs={4}><FormControlLabel control={<Checkbox />} label="Lingala" /></Grid>
                        <Grid item xs={4}><FormControlLabel control={<Checkbox />} label="Arabic" /></Grid>
                        <Grid item xs={4}><FormControlLabel control={<Checkbox />} label="Not Specified" /></Grid>
                        <Grid item xs={4}><FormControlLabel control={<Checkbox />} label="Chinese" /></Grid>
                        <Grid item xs={4}><FormControlLabel control={<Checkbox />} label="Russian" /></Grid>
                    </Grid>
                </Box>
            </FormGroup>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button onClick={() => setStep('grid')} startIcon={<span>&lt;</span>} sx={{ textTransform: 'none' }}> Back </Button>
                <Button onClick={handleNext} endIcon={<span>&gt;</span>} sx={{ textTransform: 'none' }}> Next </Button>
            </Box>
        </Box>
    );

    return (
        <Box sx={{ flex: 1, overflowY: 'auto', display: 'flex', justifyContent: 'center' }}>
            {step === 'grid' ? renderGrid() : renderForm()}
        </Box>
    );
}
