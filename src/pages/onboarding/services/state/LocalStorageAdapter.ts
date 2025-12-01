/**
 * LocalStorage Adapter
 *
 * Implements IStorageAdapter interface using browser's localStorage.
 * Demonstrates Open/Closed Principle - can easily swap for SessionStorage,
 * IndexedDB, or any other storage mechanism without changing StateManager.
 */

import { IStorageAdapter, AppState, DeckStateMap, IntroWatchedMap, PostVideoPromptMap } from './types';

export class LocalStorageAdapter implements IStorageAdapter {
  private readonly key: string;

  constructor(key: string = 'oliver_onboarding_progress_v1') {
    this.key = key;
  }

  /**
   * Save application state to localStorage
   */
  save(data: AppState): void {
    try {
      const serialized = JSON.stringify(data);
      localStorage.setItem(this.key, serialized);
    } catch (error) {
      console.error('[LocalStorageAdapter] Failed to save state:', error);
      // Silently fail - localStorage might be full or disabled
    }
  }

  /**
   * Load application state from localStorage
   * Returns null if no saved state exists or if data is invalid
   */
  load(): AppState | null {
    try {
      const raw = localStorage.getItem(this.key);
      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw);

      // Validate structure to ensure type safety
      if (!this.isValidAppState(parsed)) {
        console.warn('[LocalStorageAdapter] Invalid state structure, returning null');
        return null;
      }

      return parsed as AppState;
    } catch (error) {
      console.error('[LocalStorageAdapter] Failed to load state:', error);
      return null;
    }
  }

  /**
   * Clear stored state
   */
  clear(): void {
    try {
      localStorage.removeItem(this.key);
    } catch (error) {
      console.error('[LocalStorageAdapter] Failed to clear state:', error);
    }
  }

  /**
   * Validate that loaded data matches AppState structure
   * Prevents runtime errors from malformed localStorage data
   */
  private isValidAppState(data: any): boolean {
    if (!data || typeof data !== 'object') {
      return false;
    }

    // Validate deckState
    if (!this.isValidDeckStateMap(data.deckState)) {
      return false;
    }

    // Validate introWatched
    if (!this.isValidIntroWatchedMap(data.introWatched)) {
      return false;
    }

    // Validate postVideoPromptShown
    if (!this.isValidPostVideoPromptMap(data.postVideoPromptShown)) {
      return false;
    }

    // Validate mode
    if (data.mode !== 'presentation' && data.mode !== 'discussion') {
      return false;
    }

    // Validate currentAgent (can be null or one of the agent phases)
    if (data.currentAgent !== null) {
      const validPhases = ['beforeVideos', 'afterDeck1', 'afterDeck2', 'afterDeck3'];
      if (!validPhases.includes(data.currentAgent)) {
        return false;
      }
    }

    return true;
  }

  private isValidDeckStateMap(data: any): data is DeckStateMap {
    if (!data || typeof data !== 'object') return false;

    const decks = ['deck1', 'deck2', 'deck3'];
    for (const deck of decks) {
      const deckData = data[deck];
      if (!deckData || typeof deckData !== 'object') return false;
      if (typeof deckData.unlocked !== 'boolean') return false;
      if (typeof deckData.completed !== 'boolean') return false;
    }

    return true;
  }

  private isValidIntroWatchedMap(data: any): data is IntroWatchedMap {
    if (!data || typeof data !== 'object') return false;

    const decks = ['deck1', 'deck2', 'deck3'];
    for (const deck of decks) {
      if (typeof data[deck] !== 'boolean') return false;
    }

    return true;
  }

  private isValidPostVideoPromptMap(data: any): data is PostVideoPromptMap {
    if (!data || typeof data !== 'object') return false;

    const decks = ['deck1', 'deck2', 'deck3'];
    for (const deck of decks) {
      if (typeof data[deck] !== 'boolean') return false;
    }

    return true;
  }
}
