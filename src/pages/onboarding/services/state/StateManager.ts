/**
 * State Manager
 *
 * Centralized state management with observer pattern.
 * Demonstrates Single Responsibility Principle - only manages application state.
 * Demonstrates Dependency Inversion - depends on IStorageAdapter interface, not concrete implementation.
 */

import {
  AppState,
  DeckKey,
  DeckStateMap,
  IntroWatchedMap,
  PostVideoPromptMap,
  AgentPhase,
  AppMode,
  StateObserver,
  IStorageAdapter,
} from './types';

export class StateManager {
  private state: AppState;
  private observers: StateObserver[] = [];
  private storage: IStorageAdapter;

  constructor(storage: IStorageAdapter) {
    this.storage = storage;

    // Try to load saved state, otherwise use defaults
    const savedState = this.storage.load();
    this.state = savedState || this.getDefaultState();
  }

  /**
   * Get default/initial application state
   */
  private getDefaultState(): AppState {
    return {
      deckState: {
        deck1: { unlocked: true, completed: false },
        deck2: { unlocked: false, completed: false },
        deck3: { unlocked: false, completed: false },
      },
      introWatched: {
        deck1: false,
        deck2: false,
        deck3: false,
      },
      postVideoPromptShown: {
        deck1: false,
        deck2: false,
        deck3: false,
      },
      mode: 'presentation',
      currentAgent: null,
    };
  }

  /**
   * Get current state (returns a copy to prevent external mutations)
   */
  getState(): AppState {
    return { ...this.state };
  }

  /**
   * Update state with partial changes
   */
  setState(newState: Partial<AppState>): void {
    this.state = { ...this.state, ...newState };
    this.notifyObservers();
    this.storage.save(this.state);
  }

  /**
   * Get state for a specific deck
   */
  getDeckState(deckId: DeckKey) {
    return { ...this.state.deckState[deckId] };
  }

  /**
   * Update state for a specific deck
   */
  setDeckState(deckId: DeckKey, unlocked: boolean, completed: boolean): void {
    this.state.deckState[deckId] = { unlocked, completed };
    this.notifyObservers();
    this.storage.save(this.state);
  }

  /**
   * Mark a deck as completed and unlock the next one
   */
  completeDeck(deckId: DeckKey): void {
    this.state.deckState[deckId].completed = true;

    // Unlock next deck
    if (deckId === 'deck1') {
      this.state.deckState.deck2.unlocked = true;
    } else if (deckId === 'deck2') {
      this.state.deckState.deck3.unlocked = true;
    }

    this.notifyObservers();
    this.storage.save(this.state);
  }

  /**
   * Check if intro video has been watched for a deck
   */
  isIntroWatched(deckId: DeckKey): boolean {
    return this.state.introWatched[deckId];
  }

  /**
   * Mark intro video as watched for a deck
   */
  setIntroWatched(deckId: DeckKey, watched: boolean): void {
    this.state.introWatched[deckId] = watched;
    this.notifyObservers();
    this.storage.save(this.state);
  }

  /**
   * Check if post-video prompt has been shown for a deck
   */
  isPostVideoPromptShown(deckId: DeckKey): boolean {
    return this.state.postVideoPromptShown[deckId];
  }

  /**
   * Mark post-video prompt as shown for a deck
   */
  setPostVideoPromptShown(deckId: DeckKey, shown: boolean): void {
    this.state.postVideoPromptShown[deckId] = shown;
    this.notifyObservers();
    this.storage.save(this.state);
  }

  /**
   * Get current application mode
   */
  getMode(): AppMode {
    return this.state.mode;
  }

  /**
   * Set application mode
   */
  setMode(mode: AppMode): void {
    this.state.mode = mode;
    this.notifyObservers();
    this.storage.save(this.state);
  }

  /**
   * Get current agent phase
   */
  getCurrentAgent(): AgentPhase | null {
    return this.state.currentAgent;
  }

  /**
   * Set current agent phase
   */
  setCurrentAgent(agent: AgentPhase | null): void {
    this.state.currentAgent = agent;
    this.notifyObservers();
    this.storage.save(this.state);
  }

  /**
   * Reset progress to initial state
   */
  resetProgress(): void {
    this.state = this.getDefaultState();
    this.notifyObservers();
    this.storage.save(this.state);
  }

  /**
   * Subscribe to state changes
   */
  subscribe(observer: StateObserver): void {
    this.observers.push(observer);
  }

  /**
   * Unsubscribe from state changes
   */
  unsubscribe(observer: StateObserver): void {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  /**
   * Notify all observers of state change
   */
  private notifyObservers(): void {
    const currentState = this.getState();
    this.observers.forEach((observer) => {
      try {
        observer(currentState);
      } catch (error) {
        console.error('[StateManager] Observer error:', error);
      }
    });
  }

  /**
   * Clear all stored state
   */
  clearStorage(): void {
    this.storage.clear();
  }
}
