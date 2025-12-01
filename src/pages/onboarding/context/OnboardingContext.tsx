import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, DeckKey, Mode, AgentPhase, IntroState } from '../types';
import { STORAGE_KEY, DEMO_SKIP_INTROS_KEY } from '../constants';

interface OnboardingContextState {
  deckState: AppState;
  introWatched: IntroState;
  mode: Mode;
  activeAgentPhase: AgentPhase | null;
  currentDeck: DeckKey;
  currentStep: number;
  isLandingVisible: boolean;
}

type OnboardingAction = 
  | { type: 'SET_DECK_STATE'; payload: AppState }
  | { type: 'COMPLETE_DECK'; payload: DeckKey }
  | { type: 'UNLOCK_DECK'; payload: DeckKey }
  | { type: 'SET_INTRO_WATCHED'; payload: { deck: DeckKey; watched: boolean } }
  | { type: 'SET_MODE'; payload: Mode }
  | { type: 'SET_AGENT_PHASE'; payload: AgentPhase | null }
  | { type: 'SET_CURRENT_DECK'; payload: DeckKey }
  | { type: 'SET_CURRENT_STEP'; payload: number }
  | { type: 'HIDE_LANDING' }
  | { type: 'RESET_PROGRESS' };

const initialState: OnboardingContextState = {
  deckState: {
    deck1: { unlocked: true, completed: false },
    deck2: { unlocked: false, completed: false },
    deck3: { unlocked: false, completed: false }
  },
  introWatched: { deck1: false, deck2: false, deck3: false },
  mode: 'presentation',
  activeAgentPhase: null,
  currentDeck: 'deck1',
  currentStep: 0,
  isLandingVisible: true,
};

const OnboardingContext = createContext<{
  state: OnboardingContextState;
  dispatch: React.Dispatch<OnboardingAction>;
} | null>(null);

function onboardingReducer(state: OnboardingContextState, action: OnboardingAction): OnboardingContextState {
  switch (action.type) {
    case 'SET_DECK_STATE':
      return { ...state, deckState: action.payload };
    
    case 'COMPLETE_DECK': {
      const newDeckState = { ...state.deckState };
      newDeckState[action.payload].completed = true;
      
      // Unlock next deck
      if (action.payload === 'deck1') {
        newDeckState.deck2.unlocked = true;
      } else if (action.payload === 'deck2') {
        newDeckState.deck3.unlocked = true;
      }
      
      return { ...state, deckState: newDeckState };
    }
    
    case 'UNLOCK_DECK': {
      const newDeckState = { ...state.deckState };
      newDeckState[action.payload].unlocked = true;
      return { ...state, deckState: newDeckState };
    }
    
    case 'SET_INTRO_WATCHED': {
      const newIntroWatched = { ...state.introWatched };
      newIntroWatched[action.payload.deck] = action.payload.watched;
      return { ...state, introWatched: newIntroWatched };
    }
    
    case 'SET_MODE':
      return { ...state, mode: action.payload };
    
    case 'SET_AGENT_PHASE':
      return { ...state, activeAgentPhase: action.payload };
    
    case 'SET_CURRENT_DECK':
      return { ...state, currentDeck: action.payload };
    
    case 'SET_CURRENT_STEP':
      return { ...state, currentStep: action.payload };
    
    case 'HIDE_LANDING':
      return { ...state, isLandingVisible: false };
    
    case 'RESET_PROGRESS':
      return {
        ...state,
        deckState: initialState.deckState,
        introWatched: initialState.introWatched,
        mode: 'presentation',
        currentDeck: 'deck1',
        currentStep: 0,
      };
    
    default:
      return state;
  }
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(onboardingReducer, initialState);

  // Load state from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AppState>;
        if (parsed && typeof parsed === 'object') {
          dispatch({ type: 'SET_DECK_STATE', payload: parsed as AppState });
        }
      }
    } catch (error) {
      console.warn('Failed to load saved state:', error);
    }
  }, []);

  // Save state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.deckState));
    } catch (error) {
      console.warn('Failed to save state:', error);
    }
  }, [state.deckState]);

  // Videos are now skippable by default, no need for demo skip flag

  return (
    <OnboardingContext.Provider value={{ state, dispatch }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboardingContext() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboardingContext must be used within an OnboardingProvider');
  }
  return context;
}