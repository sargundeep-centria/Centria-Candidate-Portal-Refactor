/**
 * Deck Navigation
 *
 * Manages deck navigation, locking, and progression logic.
 * Demonstrates Single Responsibility Principle - only handles navigation rules.
 */

import { DeckKey } from '../state/types';
import { StateManager } from '../state/StateManager';
import { DeckManager } from './DeckManager';

export class DeckNavigation {
  constructor(
    private stateManager: StateManager,
    private deckManager: DeckManager
  ) {}

  /**
   * Check if a deck can be navigated to
   */
  canNavigateTo(deckId: DeckKey): boolean {
    const deckState = this.stateManager.getDeckState(deckId);
    return deckState.unlocked;
  }

  /**
   * Check if intro has been watched for a deck
   */
  canProceedPastIntro(deckId: DeckKey, demoSkipIntros: boolean = false): boolean {
    if (demoSkipIntros) {
      // Auto-mark as watched in demo mode
      this.stateManager.setIntroWatched(deckId, true);
      return true;
    }
    return this.stateManager.isIntroWatched(deckId);
  }

  /**
   * Attempt to navigate to a deck (with locking check)
   */
  navigateToDeck(deckId: DeckKey, onLocked?: () => void): boolean {
    if (!this.canNavigateTo(deckId)) {
      if (onLocked) {
        onLocked();
      }
      return false;
    }

    this.deckManager.navigateTo(deckId);
    return true;
  }

  /**
   * Handle slide change with navigation rules
   */
  handleSlideChange(
    event: any,
    onLocked?: () => void,
    onIntroRequired?: () => void
  ): boolean {
    const sections = this.deckManager.getAllSections();
    const slideEl = sections[event.indexh];
    const deckId = slideEl?.dataset.deck as DeckKey | undefined;

    // Check deck lock
    if (deckId && !this.canNavigateTo(deckId)) {
      // Bounce back to previous unlocked deck
      event.cancel = true;
      const fallback = sections.findIndex((s) =>
        this.canNavigateTo(s.dataset.deck as DeckKey)
      );
      this.deckManager.navigateToIndex(Math.max(0, fallback), 0);

      if (onLocked) {
        onLocked();
      }
      return false;
    }

    // Allow landing on intro slides
    if (slideEl && slideEl.dataset.intro === 'true') {
      return true;
    }

    // Check intro requirement
    const demoSkipIntros = localStorage.getItem('demo_skip_intros') === 'true';
    if (deckId && !this.canProceedPastIntro(deckId, demoSkipIntros)) {
      // If trying to move past intro without watching, bounce back
      const deckIntro = this.deckManager.getIntroSlide(deckId);
      if (deckIntro) {
        const introIndex = sections.indexOf(deckIntro);
        if (event.indexh !== introIndex) {
          this.deckManager.navigateToIndex(introIndex, 0);

          if (onIntroRequired) {
            onIntroRequired();
          }
          return false;
        }
      }
    }

    return true;
  }

  /**
   * Complete a deck and unlock the next one
   */
  completeDeck(deckId: DeckKey): void {
    this.stateManager.completeDeck(deckId);
  }

  /**
   * Check if a deck can be completed
   */
  canCompleteDeck(deckId: DeckKey, mode: 'presentation' | 'discussion'): boolean {
    // Must be in discussion mode
    if (mode !== 'discussion') {
      return false;
    }

    // For deck1, need USCIS acknowledgment
    if (deckId === 'deck1') {
      const ack = document.getElementById('uscisAck') as HTMLInputElement | null;
      return !!ack?.checked;
    }

    return true;
  }

  /**
   * Check if all decks are completed
   */
  areAllDecksCompleted(): boolean {
    const deck1 = this.stateManager.getDeckState('deck1');
    const deck2 = this.stateManager.getDeckState('deck2');
    const deck3 = this.stateManager.getDeckState('deck3');

    return deck1.completed && deck2.completed && deck3.completed;
  }

  /**
   * Get next unlocked deck
   */
  getNextUnlockedDeck(): DeckKey | null {
    if (this.canNavigateTo('deck2') && !this.stateManager.getDeckState('deck2').completed) {
      return 'deck2';
    }
    if (this.canNavigateTo('deck3') && !this.stateManager.getDeckState('deck3').completed) {
      return 'deck3';
    }
    return null;
  }

  /**
   * Get previous deck ID
   */
  getPreviousDeck(deckId: DeckKey): DeckKey | null {
    if (deckId === 'deck1') return null;
    if (deckId === 'deck2') return 'deck1';
    if (deckId === 'deck3') return 'deck2';
    return null;
  }

  /**
   * Reset all progress
   */
  resetProgress(): void {
    this.stateManager.resetProgress();
  }
}
