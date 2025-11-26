export type DeckKey = 'deck1' | 'deck2' | 'deck3';

export interface DeckState {
  unlocked: boolean;
  completed: boolean;
}

export interface AppState {
  deck1: DeckState;
  deck2: DeckState;
  deck3: DeckState;
}

export interface IntroState {
  deck1: boolean;
  deck2: boolean;
  deck3: boolean;
}

export type Mode = 'presentation' | 'discussion';

export type AgentPhase = 'beforeVideos' | 'afterDeck1' | 'afterDeck2' | 'afterDeck3';

export interface DeckConfig {
  id: DeckKey;
  title: string;
  videoUrl: string;
  steps: DeckStep[];
}

export interface DeckStep {
  step: number;
  title: string;
  content: string;
  isIntro?: boolean;
  requiresAcknowledgment?: boolean;
  acknowledgmentId?: string;
  links?: { url: string; text: string }[];
}

export interface VapiConfig {
  publicKey: string;
  assistantId: string;
}

export interface TranscriptEntry {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}