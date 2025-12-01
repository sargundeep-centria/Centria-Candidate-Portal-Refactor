/**
 * VAPI Client
 *
 * Wrapper around VAPI SDK for voice assistant functionality.
 * Demonstrates Single Responsibility Principle - only handles VAPI interactions.
 * Provides type-safe interface for starting/stopping voice calls.
 */

import Vapi from '@vapi-ai/web';
import { AgentPhase } from '../state/types';

export interface VAPIInstance {
  start(assistantId: string, options?: any): Promise<void>;
  stop(): void;
  send(message: any): void;
  mute(): void;
  unmute(): void;
  on(event: string, callback: (data?: any) => void): void;
}

export interface VAPIConfig {
  publicKey: string;
  assistantIds: Record<AgentPhase, string>;
  labels: Record<AgentPhase, string>;
}

export class VAPIClient {
  private instance: any = null;
  private config: VAPIConfig | null = null;
  private currentPhase: AgentPhase | null = null;

  constructor() {}

  /**
   * Initialize VAPI client with configuration
   */
  initialize(config: VAPIConfig): void {
    this.config = config;
  }

  /**
   * Get VAPI configuration
   */
  getConfig(): VAPIConfig | null {
    return this.config;
  }

  /**
   * Create a new VAPI instance
   */
  createInstance(publicKey: string): any {
    if (!publicKey) {
      throw new Error('VAPI public key is required');
    }

    this.instance = new (Vapi as any)(publicKey);
    return this.instance;
  }

  /**
   * Get current VAPI instance
   */
  getInstance(): any {
    return this.instance;
  }

  /**
   * Start assistant for a specific phase
   */
  async startAssistant(
    phase: AgentPhase,
    publicKey: string,
    kickoffMessage?: string
  ): Promise<any> {
    if (!this.config) {
      throw new Error('VAPI client not initialized. Call initialize() first.');
    }

    // Cleanup existing instance
    await this.cleanup();

    // Create new instance
    this.instance = this.createInstance(publicKey);
    this.currentPhase = phase;

    const assistantId = this.config.assistantIds[phase];
    if (!assistantId) {
      throw new Error(`No assistant ID configured for phase: ${phase}`);
    }

    console.log('[VAPIClient] Starting assistant:', {
      phase,
      assistantId,
      label: this.config.labels[phase],
      kickoffMessage,
    });

    // Start the call
    await this.instance.start(assistantId);

    return this.instance;
  }

  /**
   * Stop current assistant
   */
  async stopAssistant(): Promise<void> {
    await this.cleanup();
  }

  /**
   * Get current agent phase
   */
  getCurrentPhase(): AgentPhase | null {
    return this.currentPhase;
  }

  /**
   * Send system message to assistant
   */
  sendSystemMessage(message: string): void {
    if (!this.instance) {
      console.warn('[VAPIClient] Cannot send message - no active instance');
      return;
    }

    try {
      if (typeof this.instance.send === 'function') {
        this.instance.send({
          role: 'system',
          content: message,
        });
      } else {
        console.warn('[VAPIClient] Instance does not support send method');
      }
    } catch (error) {
      console.error('[VAPIClient] Failed to send system message:', error);
    }
  }

  /**
   * Cleanup current instance
   */
  private async cleanup(): Promise<void> {
    if (this.instance) {
      try {
        if (typeof this.instance.stop === 'function') {
          this.instance.stop();
        }
        // Wait for cleanup to complete
        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (error) {
        console.warn('[VAPIClient] Error during cleanup:', error);
      }
      this.instance = null;
      this.currentPhase = null;
    }
  }

  /**
   * Check if assistant is currently active
   */
  isActive(): boolean {
    return this.instance !== null;
  }

  /**
   * Setup event handlers for VAPI instance
   */
  setupEventHandlers(handlers: {
    onSpeechStart?: () => void;
    onSpeechEnd?: () => void;
    onCallStart?: () => void;
    onCallEnd?: () => void;
    onError?: (error: any) => void;
    onVolumeLevel?: (level: number) => void;
    onMessage?: (message: any) => void;
  }): void {
    if (!this.instance) {
      console.warn('[VAPIClient] Cannot setup handlers - no active instance');
      return;
    }

    if (handlers.onSpeechStart) {
      this.instance.on('speech-start', handlers.onSpeechStart);
    }

    if (handlers.onSpeechEnd) {
      this.instance.on('speech-end', handlers.onSpeechEnd);
    }

    if (handlers.onCallStart) {
      this.instance.on('call-start', handlers.onCallStart);
    }

    if (handlers.onCallEnd) {
      this.instance.on('call-end', handlers.onCallEnd);
    }

    if (handlers.onError) {
      this.instance.on('error', handlers.onError);
    }

    if (handlers.onVolumeLevel) {
      this.instance.on('volume-level', handlers.onVolumeLevel);
    }

    if (handlers.onMessage) {
      this.instance.on('message', handlers.onMessage);
    }
  }
}
