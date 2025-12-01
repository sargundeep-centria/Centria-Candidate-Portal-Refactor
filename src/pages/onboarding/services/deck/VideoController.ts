/**
 * Video Controller
 *
 * Manages video playback for intro videos.
 * Demonstrates Single Responsibility Principle - only handles video controls.
 * Demonstrates Liskov Substitution Principle - base class can be extended for different video types.
 */

import { DeckKey } from '../state/types';

export type VideoEventCallback = () => void;
export type VideoProgressCallback = (progress: number) => void;

export abstract class VideoController {
  protected videoElement: HTMLVideoElement;
  protected readonly COMPLETION_THRESHOLD = 0.95;

  constructor(videoId: string) {
    const element = document.getElementById(videoId);
    if (!element || !(element instanceof HTMLVideoElement)) {
      throw new Error(`Video element with id '${videoId}' not found`);
    }
    this.videoElement = element;
  }

  /**
   * Play the video
   */
  play(): void {
    this.videoElement.play();
  }

  /**
   * Pause the video
   */
  pause(): void {
    this.videoElement.pause();
  }

  /**
   * Get current playback progress (0-1)
   */
  getProgress(): number {
    if (!this.videoElement.duration) return 0;
    return this.videoElement.currentTime / this.videoElement.duration;
  }

  /**
   * Check if video is completed (reached threshold)
   */
  isCompleted(): boolean {
    return this.getProgress() >= this.COMPLETION_THRESHOLD;
  }

  /**
   * Seek to specific percentage
   */
  seekToPercentage(percentage: number): void {
    if (!this.videoElement.duration) return;
    this.videoElement.currentTime = (this.videoElement.duration * percentage) / 100;
  }

  /**
   * Get current time in seconds
   */
  getCurrentTime(): number {
    return this.videoElement.currentTime;
  }

  /**
   * Get total duration in seconds
   */
  getDuration(): number {
    return this.videoElement.duration || 0;
  }

  /**
   * Check if video is playing
   */
  isPlaying(): boolean {
    return !this.videoElement.paused && !this.videoElement.ended;
  }

  /**
   * Enable/disable controls
   */
  setControls(enabled: boolean): void {
    this.videoElement.controls = enabled;
  }

  /**
   * Setup completion detection (fires when video ends OR when dragged to 95%+)
   */
  abstract onCompletion(callback: VideoEventCallback): void;

  /**
   * Setup progress tracking
   */
  onProgress(callback: VideoProgressCallback): void {
    this.videoElement.addEventListener('timeupdate', () => {
      callback(this.getProgress());
    });
  }
}

/**
 * Intro Video Controller
 *
 * Specialized controller for intro videos with completion tracking
 */
export class IntroVideoController extends VideoController {
  private completionCallback: VideoEventCallback | null = null;
  private hasCalledCompletion: boolean = false;

  /**
   * Setup completion detection
   * Fires when video ends OR when dragged to 95%+
   */
  onCompletion(callback: VideoEventCallback): void {
    this.completionCallback = callback;
    this.hasCalledCompletion = false;

    // Fire on video end
    this.videoElement.addEventListener('ended', () => {
      this.triggerCompletion();
    }, { once: true });

    // Fire if user drags to 95%+
    this.videoElement.addEventListener('timeupdate', () => {
      if (this.isCompleted() && !this.hasCalledCompletion) {
        this.triggerCompletion();
      }
    });
  }

  /**
   * Trigger completion callback (only once)
   */
  private triggerCompletion(): void {
    if (this.hasCalledCompletion) return;
    this.hasCalledCompletion = true;

    if (this.completionCallback) {
      this.completionCallback();
    }
  }

  /**
   * Reset completion state (useful for testing)
   */
  resetCompletion(): void {
    this.hasCalledCompletion = false;
  }
}

/**
 * Video Manager
 *
 * Manages all intro videos for the application
 */
export class VideoManager {
  private controllers: Map<DeckKey, IntroVideoController> = new Map();

  constructor() {
    this.initializeControllers();
  }

  /**
   * Initialize video controllers for all decks
   */
  private initializeControllers(): void {
    const deckIds: DeckKey[] = ['deck1', 'deck2', 'deck3'];

    deckIds.forEach((deckId) => {
      const videoId = `video-${deckId}`;
      const videoElement = document.getElementById(videoId);

      if (videoElement instanceof HTMLVideoElement) {
        try {
          const controller = new IntroVideoController(videoId);
          controller.setControls(true);
          this.controllers.set(deckId, controller);
        } catch (error) {
          console.warn(`[VideoManager] Failed to initialize controller for ${deckId}:`, error);
        }
      }
    });
  }

  /**
   * Get controller for a specific deck
   */
  getController(deckId: DeckKey): IntroVideoController | null {
    return this.controllers.get(deckId) || null;
  }

  /**
   * Setup completion handler for a deck
   */
  onVideoCompletion(deckId: DeckKey, callback: VideoEventCallback): void {
    const controller = this.getController(deckId);
    if (controller) {
      controller.onCompletion(callback);
    }
  }

  /**
   * Setup progress tracking for a deck
   */
  onVideoProgress(deckId: DeckKey, callback: VideoProgressCallback): void {
    const controller = this.getController(deckId);
    if (controller) {
      controller.onProgress(callback);
    }
  }

  /**
   * Check if video is completed for a deck
   */
  isVideoCompleted(deckId: DeckKey): boolean {
    const controller = this.getController(deckId);
    return controller ? controller.isCompleted() : false;
  }
}
