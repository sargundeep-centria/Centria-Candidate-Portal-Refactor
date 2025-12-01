import React from 'react';
import { styled } from '@mui/material/styles';
import { Box, Button } from '../../shared/mui';
import { PlayArrow, CheckCircle, NavigateBefore, NavigateNext } from '../../shared/mui-icons';
import { useOnboardingContext } from '../../context/OnboardingContext';
import { useToast } from '../../shared/Toast';

const ControlsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(1.5, 2),
  backgroundColor: theme.palette.background.paper,
  borderTop: `1px solid ${theme.palette.divider}`,
}));

const ControlButton = styled(Button)({
  textTransform: 'none',
  fontWeight: 600,
});

const Spacer = styled(Box)({
  flex: 1,
});

interface DeckControlsProps {
  canGoNext: boolean;
  canGoPrev: boolean;
  onNext: () => void;
  onPrev: () => void;
  isLastStep: boolean;
  acknowledgmentChecked: boolean;
}

export default function DeckControls({
  canGoNext,
  canGoPrev,
  onNext,
  onPrev,
  isLastStep,
  acknowledgmentChecked
}: DeckControlsProps) {
  const { state, dispatch } = useOnboardingContext();
  const { showToast } = useToast();

  const handleStartPresentation = () => {
    dispatch({ type: 'SET_MODE', payload: 'presentation' });
  };

  const handleMarkComplete = () => {
    const currentDeck = state.currentDeck;
    
    // Check acknowledgment for deck1
    if (currentDeck === 'deck1' && !acknowledgmentChecked) {
      showToast('Please acknowledge the USCIS resource before completing.', 'warning');
      return;
    }

    dispatch({ type: 'COMPLETE_DECK', payload: currentDeck });
    
    // Auto-progress to next deck if available
    if (currentDeck === 'deck1') {
      showToast('Section 1 completed! Moving to Section 2.', 'success');
      dispatch({ type: 'SET_CURRENT_DECK', payload: 'deck2' });
      dispatch({ type: 'SET_CURRENT_STEP', payload: 0 });
    } else if (currentDeck === 'deck2') {
      showToast('Section 2 completed! Moving to Section 3.', 'success');
      dispatch({ type: 'SET_CURRENT_DECK', payload: 'deck3' });
      dispatch({ type: 'SET_CURRENT_STEP', payload: 0 });
    } else if (currentDeck === 'deck3') {
      showToast('All sections completed! 🎉', 'success');
    }
  };

  const canMarkComplete = () => {
    // Only allow completion on the last step of each deck
    if (!isLastStep) return false;
    if (state.currentDeck === 'deck1' && !acknowledgmentChecked) return false;
    return true;
  };

  return (
    <ControlsContainer>
      <ControlButton
        variant="contained"
        startIcon={<PlayArrow />}
        onClick={handleStartPresentation}
        disabled={state.mode === 'presentation'}
        size="small"
      >
        Start Presentation
      </ControlButton>

      <ControlButton
        variant="outlined"
        startIcon={<NavigateBefore />}
        onClick={onPrev}
        disabled={!canGoPrev}
        size="small"
      >
        Previous
      </ControlButton>

      <ControlButton
        variant="outlined"
        endIcon={<NavigateNext />}
        onClick={onNext}
        disabled={!canGoNext}
        size="small"
      >
        Next
      </ControlButton>

      <Spacer />

      {isLastStep && (
        <ControlButton
          variant="contained"
          color="success"
          startIcon={<CheckCircle />}
          onClick={handleMarkComplete}
          disabled={!canMarkComplete()}
          size="small"
        >
          Mark Section Complete
        </ControlButton>
      )}
    </ControlsContainer>
  );
}