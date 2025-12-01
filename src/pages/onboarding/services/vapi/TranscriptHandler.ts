/**
 * Transcript Handler
 *
 * Manages transcript display for VAPI conversations.
 * Demonstrates Single Responsibility Principle - only handles transcript UI.
 */

export interface TranscriptMessage {
  role: 'user' | 'assistant';
  text: string;
}

export class TranscriptHandler {
  private transcriptElement: HTMLElement | null = null;
  private displayedTranscripts: Set<string> = new Set();

  constructor(transcriptElementId: string = 'transcript') {
    this.transcriptElement = document.getElementById(transcriptElementId);
  }

  /**
   * Setup transcript listener for a VAPI instance
   */
  setupListener(vapiInstance: any): void {
    if (!this.transcriptElement) {
      console.warn('[TranscriptHandler] Transcript element not found');
      return;
    }

    vapiInstance.on('message', (message: any) => {
      // Only display final transcripts to avoid repeats
      if (message.type === 'transcript' && message.transcriptType === 'final') {
        const role = message.role || 'unknown';
        const text = message.transcript || '';

        // Create unique key to avoid duplicates
        const key = `${role}:${text}`;

        // Skip if already displayed
        if (this.displayedTranscripts.has(key)) return;
        this.displayedTranscripts.add(key);

        // Add to display
        this.addTranscript(role as 'user' | 'assistant', text);
      }
    });
  }

  /**
   * Add a transcript entry to the display
   */
  addTranscript(role: 'user' | 'assistant', text: string, createNew: boolean = true): void {
    if (!this.transcriptElement) return;

    const who = role === 'user' ? 'You' : 'Assistant';

    if (createNew) {
      // Always create a new line for a new turn
      const div = document.createElement('div');
      div.className = `transcript-entry transcript-${role}`;

      const label = document.createElement('strong');
      label.textContent = role === 'user' ? 'You: ' : 'Assistant: ';

      const content = document.createElement('span');
      content.textContent = text;

      div.appendChild(label);
      div.appendChild(content);
      this.transcriptElement.appendChild(div);
    } else {
      // Update existing line or create if none exists
      const lines = this.transcriptElement.querySelectorAll(`.transcript-entry.transcript-${role}`);
      const lastLine = lines[lines.length - 1] as HTMLDivElement;

      if (lastLine) {
        // Update existing line in place
        const label = lastLine.querySelector('strong');
        const content = lastLine.querySelector('span');
        if (label && content) {
          content.textContent = text;
        }
      } else {
        // Create new line if none exists for this role
        this.addTranscript(role, text, true);
      }
    }

    // Auto-scroll to bottom
    this.transcriptElement.scrollTop = this.transcriptElement.scrollHeight;
  }

  /**
   * Clear all transcripts
   */
  clear(): void {
    if (this.transcriptElement) {
      this.transcriptElement.innerHTML = '';
    }
    this.displayedTranscripts.clear();
  }

  /**
   * Get all transcript messages
   */
  getTranscripts(): TranscriptMessage[] {
    if (!this.transcriptElement) return [];

    const entries = this.transcriptElement.querySelectorAll('.transcript-entry');
    const transcripts: TranscriptMessage[] = [];

    entries.forEach((entry) => {
      const role = entry.classList.contains('transcript-user') ? 'user' : 'assistant';
      const content = entry.querySelector('span');
      if (content) {
        transcripts.push({
          role,
          text: content.textContent || '',
        });
      }
    });

    return transcripts;
  }

  /**
   * Export transcripts as text
   */
  exportAsText(): string {
    const transcripts = this.getTranscripts();
    return transcripts.map((t) => `${t.role === 'user' ? 'You' : 'Assistant'}: ${t.text}`).join('\n');
  }

  /**
   * Export transcripts as JSON
   */
  exportAsJSON(): string {
    return JSON.stringify(this.getTranscripts(), null, 2);
  }
}
