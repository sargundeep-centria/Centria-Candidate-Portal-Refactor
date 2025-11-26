import React, { useState, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import { Box } from '../../shared/mui';
import { useOnboardingContext } from '../../context/OnboardingContext';
import { DECK_CONFIGS } from '../../constants';
import DeckSelector from './DeckSelector';
import VideoPlayer from '../VideoPlayer';
import SlideContent from '../SlideContent';
import DeckControls from './DeckControls';

const PresentationContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
});

const ContentContainer = styled(Box)({
  flex: 1,
  position: 'relative',
});

export default function DeckPresentation() {
  const { state, dispatch } = useOnboardingContext();
  const [acknowledgmentChecked, setAcknowledgmentChecked] = useState(false);

  const currentDeckConfig = DECK_CONFIGS.find(d => d.id === state.currentDeck);
  const currentStep = currentDeckConfig?.steps[state.currentStep];

  const canNavigateToStep = (stepIndex: number): boolean => {
    if (!currentDeckConfig) return false;
    
    const step = currentDeckConfig.steps[stepIndex];
    if (!step) return false;

    // Allow navigation to any step - videos are now skippable
    return true;
  };

  const handleNextStep = () => {
    if (!currentDeckConfig) return;
    
    const nextStep = state.currentStep + 1;
    if (nextStep < currentDeckConfig.steps.length && canNavigateToStep(nextStep)) {
      dispatch({ type: 'SET_CURRENT_STEP', payload: nextStep });
    }
  };

  const handlePrevStep = () => {
    const prevStep = state.currentStep - 1;
    if (prevStep >= 0) {
      dispatch({ type: 'SET_CURRENT_STEP', payload: prevStep });
    }
  };

  const handleAcknowledgmentChange = (checked: boolean) => {
    setAcknowledgmentChecked(checked);
  };

  // Reset acknowledgment when deck changes
  useEffect(() => {
    setAcknowledgmentChecked(false);
  }, [state.currentDeck]);

  if (!currentDeckConfig || !currentStep) {
    return <Box>Loading...</Box>;
  }

  return (
    <PresentationContainer>
      <DeckSelector />

      <ContentContainer>
        {currentStep.isIntro ? (
          <VideoPlayer
            deckId={state.currentDeck}
            videoUrl={currentDeckConfig.videoUrl}
            isIntro={true}
          />
        ) : (
          <SlideContent
            step={currentStep}
            onAcknowledgmentChange={handleAcknowledgmentChange}
            acknowledgmentChecked={acknowledgmentChecked}
          />
        )}
      </ContentContainer>

      <DeckControls
        canGoNext={canNavigateToStep(state.currentStep + 1)}
        canGoPrev={state.currentStep > 0}
        onNext={handleNextStep}
        onPrev={handlePrevStep}
        isLastStep={state.currentStep === (currentDeckConfig.steps.length - 1)}
        acknowledgmentChecked={acknowledgmentChecked}
      />
    </PresentationContainer>
  );
}