import React from 'react';
import { styled } from '@mui/material/styles';
import { Box, Button, Chip } from '../../shared/mui';
import { Lock, CheckCircle } from '../../shared/mui-icons';
import { useOnboardingContext } from '../../context/OnboardingContext';
import { DECK_CONFIGS } from '../../constants';
import { DeckKey } from '../../types';

const SelectorContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(1.5, 2),
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  gap: theme.spacing(2),
}));

const ButtonsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(1),
  flexWrap: 'wrap',
}));

const DeckButton = styled(Button)({
  minWidth: 'auto',
  fontWeight: 600,
  textTransform: 'none',
});

const ModeChip = styled(Chip)(({ theme }) => ({
  color: theme.palette.text.secondary,
}));

export default function DeckSelector() {
  const { state, dispatch } = useOnboardingContext();

  const handleDeckSelect = (deckId: DeckKey) => {
    const deckState = state.deckState[deckId];
    if (!deckState.unlocked) {
      // Show toast or error message
      return;
    }
    dispatch({ type: 'SET_CURRENT_DECK', payload: deckId });
    dispatch({ type: 'SET_CURRENT_STEP', payload: 0 });
  };

  const getModeLabel = () => {
    return state.mode === 'presentation' ? 'Presentation mode' : 'Discussion & Action mode';
  };

  return (
    <SelectorContainer>
      <ButtonsContainer>
        {DECK_CONFIGS.map((deck) => {
          const deckState = state.deckState[deck.id];
          const isActive = state.currentDeck === deck.id;

          return (
            <DeckButton
              key={deck.id}
              variant={isActive ? 'contained' : 'outlined'}
              size="small"
              disabled={!deckState.unlocked}
              onClick={() => handleDeckSelect(deck.id)}
              startIcon={
                !deckState.unlocked ? (
                  <Lock fontSize="small" />
                ) : deckState.completed ? (
                  <CheckCircle fontSize="small" />
                ) : null
              }
            >
              {deck.title}
            </DeckButton>
          );
        })}
      </ButtonsContainer>

      <ModeChip
        label={getModeLabel()}
        size="small"
        variant="outlined"
      />
    </SelectorContainer>
  );
}