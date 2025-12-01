/**
 * State Type Definitions
 *
 * Centralized type definitions for application state management.
 * Following Single Responsibility Principle - this file only defines types.
 */

// Deck identifiers
export type DeckKey = 'deck1' | 'deck2' | 'deck3';

// Individual deck state
export interface DeckState {
  unlocked: boolean;
  completed: boolean;
}

// Deck state map (all three decks)
export interface DeckStateMap {
  deck1: DeckState;
  deck2: DeckState;
  deck3: DeckState;
}

// Intro video watched state
export interface IntroWatchedMap {
  deck1: boolean;
  deck2: boolean;
  deck3: boolean;
}

// Post-video prompt shown flags
export interface PostVideoPromptMap {
  deck1: boolean;
  deck2: boolean;
  deck3: boolean;
}

// Agent phase types
export type AgentPhase = 'beforeVideos' | 'afterDeck1' | 'afterDeck2' | 'afterDeck3';

// Application mode
export type AppMode = 'presentation' | 'discussion';

// Complete application state
export interface AppState {
  deckState: DeckStateMap;
  introWatched: IntroWatchedMap;
  postVideoPromptShown: PostVideoPromptMap;
  mode: AppMode;
  currentAgent: AgentPhase | null;
}

// State observer callback type
export type StateObserver = (state: AppState) => void;

// Storage adapter interface (Open/Closed Principle - open for extension)
export interface IStorageAdapter {
  save(data: AppState): void;
  load(): AppState | null;
  clear(): void;
}
