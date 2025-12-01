/**
 * Deck Manager
 *
 * Manages Reveal.js deck initialization and navigation.
 * Demonstrates Single Responsibility Principle - only handles deck management.
 */

import { DeckKey } from '../state/types';

export type SlideChangeCallback = (deckId: DeckKey) => void;
export type SlideTransitionEndCallback = () => void;

export class DeckManager {
  private deck: any;
  private slideChangeCallbacks: SlideChangeCallback[] = [];
  private slideTransitionEndCallbacks: SlideTransitionEndCallback[] = [];

  constructor(revealInstance: any) {
    this.deck = revealInstance;
  }

  /**
   * Initialize Reveal.js deck
   */
  initialize(): void {
    this.deck.initialize();
    this.setupEventListeners();
  }

  /**
   * Get current deck ID
   */
  getCurrentDeckId(): DeckKey {
    const currentSlide = this.deck.getCurrentSlide() as HTMLElement | null;
    return (currentSlide?.dataset.deck as DeckKey) || 'deck1';
  }

  /**
   * Get current slide element
   */
  getCurrentSlide(): HTMLElement | null {
    return this.deck.getCurrentSlide() as HTMLElement | null;
  }

  /**
   * Get all sections (slides)
   */
  getAllSections(): HTMLElement[] {
    return Array.from(document.querySelectorAll<HTMLElement>('.reveal .slides > section'));
  }

  /**
   * Get indices of current slide
   */
  getIndices(): { h: number; v: number } {
    return this.deck.getIndices();
  }

  /**
   * Navigate to a specific deck
   */
  navigateTo(deckId: DeckKey): void {
    const firstSlideOfDeck = document.querySelector(
      `.reveal .slides > section[data-deck="${deckId}"]`
    );

    if (!firstSlideOfDeck) return;

    const sections = this.getAllSections();
    const hIndex = sections.indexOf(firstSlideOfDeck as HTMLElement);

    this.deck.slide(hIndex, 0);
  }

  /**
   * Navigate to specific slide index
   */
  navigateToIndex(h: number, v: number = 0): void {
    this.deck.slide(h, v);
  }

  /**
   * Configure Reveal.js settings
   */
  configure(options: any): void {
    this.deck.configure(options);
  }

  /**
   * Register callback for slide changes
   */
  onSlideChange(callback: SlideChangeCallback): void {
    this.slideChangeCallbacks.push(callback);
  }

  /**
   * Register callback for slide transition end
   */
  onSlideTransitionEnd(callback: SlideTransitionEndCallback): void {
    this.slideTransitionEndCallbacks.push(callback);
  }

  /**
   * Setup internal event listeners
   */
  private setupEventListeners(): void {
    this.deck.on('slidechanged', (event: any) => {
      const deckId = this.getCurrentDeckId();
      this.slideChangeCallbacks.forEach((callback) => {
        try {
          callback(deckId);
        } catch (error) {
          console.error('[DeckManager] Slide change callback error:', error);
        }
      });
    });

    this.deck.on('slidetransitionend', () => {
      this.slideTransitionEndCallbacks.forEach((callback) => {
        try {
          callback();
        } catch (error) {
          console.error('[DeckManager] Slide transition end callback error:', error);
        }
      });
    });
  }

  /**
   * Get Reveal.js instance (for advanced usage)
   */
  getRevealInstance(): any {
    return this.deck;
  }

  /**
   * Get slides for a specific deck
   */
  getSlidesForDeck(deckId: DeckKey): HTMLElement[] {
    const sections = this.getAllSections();
    return sections.filter((s) => s.dataset.deck === deckId);
  }

  /**
   * Check if current slide is intro slide
   */
  isIntroSlide(): boolean {
    const currentSlide = this.getCurrentSlide();
    return currentSlide?.dataset.intro === 'true';
  }

  /**
   * Get intro slide for a specific deck
   */
  getIntroSlide(deckId: DeckKey): HTMLElement | null {
    const sections = this.getAllSections();
    return sections.find((s) => s.dataset.deck === deckId && s.dataset.intro === 'true') || null;
  }

  /**
   * Check if at last slide of current deck
   */
  isAtLastSlideOfDeck(): boolean {
    const deckId = this.getCurrentDeckId();
    const deckSlides = this.getSlidesForDeck(deckId);
    const sections = this.getAllSections();
    const indices = this.getIndices();

    if (deckSlides.length === 0) return false;

    const lastSlide = deckSlides[deckSlides.length - 1];
    const lastIndex = sections.indexOf(lastSlide);

    return indices.h >= lastIndex;
  }
}
