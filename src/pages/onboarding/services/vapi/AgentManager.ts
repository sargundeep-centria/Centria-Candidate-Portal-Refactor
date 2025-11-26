/**
 * Agent Manager
 *
 * Manages multi-agent orchestration for different onboarding phases.
 * Demonstrates Single Responsibility Principle - only handles agent lifecycle and switching.
 */

import Vapi from '@vapi-ai/web';
import { AgentPhase } from '../state/types';
import { VAPIClient } from './VAPIClient';

export interface AgentConfig {
  assistantIds: Record<AgentPhase, string>;
  labels: Record<AgentPhase, string>;
}

export class AgentManager {
  private currentPhase: AgentPhase | null = null;
  private currentInstance: any = null;
  private config: AgentConfig;
  private publicKey: string | null = null;

  constructor(config: AgentConfig) {
    this.config = config;
  }

  /**
   * Set the VAPI public key (must be called before starting agents)
   */
  setPublicKey(publicKey: string): void {
    this.publicKey = publicKey;
  }

  /**
   * Get current agent phase
   */
  getCurrentPhase(): AgentPhase | null {
    return this.currentPhase;
  }

  /**
   * Get current VAPI instance
   */
  getCurrentInstance(): any {
    return this.currentInstance;
  }

  /**
   * Get label for current phase
   */
  getCurrentLabel(): string {
    if (!this.currentPhase) return '(not connected)';
    return this.config.labels[this.currentPhase];
  }

  /**
   * Switch to a different agent phase
   */
  async switchAgent(
    phase: AgentPhase,
    kickoffMessage?: string,
    onSetup?: (vapi: any) => void
  ): Promise<void> {
    if (!this.publicKey) {
      throw new Error('Public key not set. Call setPublicKey() first.');
    }

    // Cleanup existing instance
    await this.cleanup();

    // Create new instance
    const vapi = new (Vapi as any)(this.publicKey);
    this.currentInstance = vapi;
    this.currentPhase = phase;

    // Allow caller to setup event handlers
    if (onSetup) {
      onSetup(vapi);
    }

    // Start the assistant
    const assistantId = this.config.assistantIds[phase];
    console.log('[AgentManager] Starting assistant:', {
      phase,
      assistantId,
      label: this.config.labels[phase],
      kickoffMessage,
    });

    await vapi.start(assistantId);
  }

  /**
   * Stop current agent
   */
  async stopAgent(): Promise<void> {
    await this.cleanup();
  }

  /**
   * Check if an agent is currently active
   */
  isActive(): boolean {
    return this.currentInstance !== null;
  }

  /**
   * Send system message to current agent
   */
  sendSystemMessage(message: string): void {
    if (!this.currentInstance) {
      console.warn('[AgentManager] Cannot send message - no active instance');
      return;
    }

    try {
      if (typeof this.currentInstance.send === 'function') {
        this.currentInstance.send({
          role: 'system',
          content: message,
        });
      } else {
        console.warn('[AgentManager] Instance does not support send method');
      }
    } catch (error) {
      console.error('[AgentManager] Failed to send system message:', error);
    }
  }

  /**
   * Cleanup current instance
   */
  private async cleanup(): Promise<void> {
    if (this.currentInstance) {
      try {
        if (typeof this.currentInstance.stop === 'function') {
          this.currentInstance.stop();
        }
        // Wait for cleanup to complete
        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (error) {
        console.warn('[AgentManager] Error during cleanup:', error);
      }
      this.currentInstance = null;
      this.currentPhase = null;
    }
  }

  /**
   * Get assistant ID for a specific phase
   */
  getAssistantId(phase: AgentPhase): string {
    return this.config.assistantIds[phase];
  }

  /**
   * Get label for a specific phase
   */
  getLabel(phase: AgentPhase): string {
    return this.config.labels[phase];
  }
}
