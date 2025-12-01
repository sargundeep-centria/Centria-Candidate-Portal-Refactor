/**
 * Audio Manager
 *
 * Manages audio playback and microphone handling for VAPI calls.
 * Demonstrates Single Responsibility Principle - only handles audio/microphone.
 */

export class AudioManager {
  private audioContext: AudioContext | null = null;
  private mediaSource: MediaStreamAudioSourceNode | null = null;
  private workletNode: AudioWorkletNode | null = null;
  private processor: ScriptProcessorNode | null = null;
  private destNode: AudioNode | null = null;
  private outputGain: GainNode | null = null;
  private outputComp: DynamicsCompressorNode | null = null;

  private userMuted: boolean = false;
  private duckingMuted: boolean = false;
  private micLevelElement: HTMLElement | null = null;

  private playQueue: Float32Array[] = [];
  private bufferedSamples: number = 0;
  private playing: boolean = false;

  constructor() {
    this.micLevelElement = document.getElementById('micLevel');
  }

  /**
   * Start microphone with audio processing
   */
  async startMicrophone(
    stream: MediaStream,
    onAudioData?: (data: ArrayBuffer) => void
  ): Promise<void> {
    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({
      sampleRate: 16000,
    });

    this.mediaSource = this.audioContext.createMediaStreamSource(stream);

    // Setup output chain for playback (gain + optional compressor)
    this.outputGain = this.audioContext.createGain();
    this.outputGain.gain.value = 2.0; // 200%

    this.outputComp = this.audioContext.createDynamicsCompressor();
    this.outputComp.threshold.value = -24; // mild boost
    this.outputComp.knee.value = 30;
    this.outputComp.ratio.value = 6;
    this.outputComp.attack.value = 0.003;
    this.outputComp.release.value = 0.25;

    this.outputComp.connect(this.outputGain);
    this.outputGain.connect(this.audioContext.destination);

    // Preferred: AudioWorklet for stable low-latency frames
    const useWorklet = !!this.audioContext.audioWorklet;

    if (useWorklet) {
      try {
        await this.setupWorklet(onAudioData);
      } catch (error) {
        console.warn('[AudioManager] Worklet failed, falling back to ScriptProcessor');
        this.setupScriptProcessor(onAudioData);
      }
    } else {
      this.setupScriptProcessor(onAudioData);
    }
  }

  /**
   * Setup AudioWorklet for audio processing
   */
  private async setupWorklet(onAudioData?: (data: ArrayBuffer) => void): Promise<void> {
    if (!this.audioContext || !this.mediaSource) return;

    await this.audioContext.audioWorklet.addModule('/src/worklets/mic-processor.js');

    this.workletNode = new AudioWorkletNode(this.audioContext, 'mic-processor', {
      numberOfInputs: 1,
      numberOfOutputs: 0,
      channelCount: 1,
    });

    const chunkTargetMs = 30; // ~30ms chunks to reduce overhead
    const samplesPerChunk = Math.floor((this.audioContext.sampleRate * chunkTargetMs) / 1000);
    let accum = new Float32Array(0);

    // Simple VAD based on peak level with hangover
    const vadThreshold = 0.015;
    const vadHangoverMs = 220;
    let lastVoiceTs = 0;

    this.workletNode.port.onmessage = (e) => {
      const frame = e.data as Float32Array;

      // Level meter
      if (this.micLevelElement) {
        let max = 0;
        for (let i = 0; i < frame.length; i++) {
          max = Math.max(max, Math.abs(frame[i]));
        }
        this.micLevelElement.style.width = `${Math.min(100, Math.floor(max * 150))}%`;
      }

      // VAD: update speaking state
      let peak = 0;
      for (let i = 0; i < frame.length; i++) {
        const a = Math.abs(frame[i]);
        if (a > peak) peak = a;
      }

      const now = performance.now();
      if (peak >= vadThreshold) {
        lastVoiceTs = now;
      }

      // Relax gating: send whenever not user-muted and not auto-ducked
      const canSend = !this.userMuted && !this.duckingMuted;

      // Accumulate ~30ms and send only if allowed
      const merged = new Float32Array(accum.length + frame.length);
      merged.set(accum, 0);
      merged.set(frame, accum.length);
      accum = merged;

      while (accum.length >= samplesPerChunk) {
        const chunk = accum.subarray(0, samplesPerChunk);
        const rest = accum.subarray(samplesPerChunk);

        if (canSend && onAudioData) {
          onAudioData(this.f32ToInt16(chunk).buffer as ArrayBuffer);
        }

        // Drop consumed either way to avoid backlog
        accum = rest.slice();
      }
    };

    this.mediaSource.connect(this.workletNode);

    // Keep context alive
    this.destNode = this.audioContext.createGain();
    (this.destNode as GainNode).gain.value = 0.0;
    this.workletNode.connect(this.destNode);
    this.destNode.connect(this.audioContext.destination);
  }

  /**
   * Setup ScriptProcessor as fallback
   */
  private setupScriptProcessor(onAudioData?: (data: ArrayBuffer) => void): void {
    if (!this.audioContext || !this.mediaSource) return;

    this.processor = this.audioContext.createScriptProcessor(1024, 1, 1);
    this.processor.onaudioprocess = (ev) => {
      const input = ev.inputBuffer.getChannelData(0);

      let max = 0;
      for (let i = 0; i < input.length; i++) {
        max = Math.max(max, Math.abs(input[i]));
      }

      if (this.micLevelElement) {
        this.micLevelElement.style.width = `${Math.min(100, Math.floor(max * 150))}%`;
      }

      // Relax gating: send whenever not user-muted and not auto-ducked
      if (!this.userMuted && !this.duckingMuted && onAudioData) {
        onAudioData(this.f32ToInt16(input).buffer as ArrayBuffer);
      }
    };

    this.mediaSource.connect(this.processor);

    this.destNode = this.audioContext.createGain();
    (this.destNode as GainNode).gain.value = 0.0;
    this.processor.connect(this.destNode);
    this.destNode.connect(this.audioContext.destination);
  }

  /**
   * Stop microphone
   */
  stopMicrophone(): void {
    try {
      this.processor?.disconnect();
    } catch {}
    try {
      this.mediaSource?.disconnect();
    } catch {}
    try {
      this.destNode?.disconnect();
    } catch {}

    this.processor = null;
    this.mediaSource = null;
    this.destNode = null;

    this.audioContext?.close();
    this.audioContext = null;

    if (this.micLevelElement) {
      this.micLevelElement.style.width = '0%';
    }
  }

  /**
   * Mute microphone
   */
  mute(): void {
    this.userMuted = true;
  }

  /**
   * Unmute microphone
   */
  unmute(): void {
    this.userMuted = false;
  }

  /**
   * Check if muted
   */
  isMuted(): boolean {
    return this.userMuted;
  }

  /**
   * Set ducking mute (automatic muting during playback)
   */
  setDuckingMute(muted: boolean): void {
    this.duckingMuted = muted;
  }

  /**
   * Enqueue PCM16 audio for playback
   */
  enqueuePcm16(buffer: ArrayBuffer): void {
    if (!this.audioContext) return;

    const int16 = new Int16Array(buffer);
    const f32 = new Float32Array(int16.length);

    for (let i = 0; i < int16.length; i++) {
      f32[i] = int16[i] / 32768;
    }

    this.playQueue.push(f32);
    this.bufferedSamples += f32.length;

    if (!this.playing) {
      this.drainQueue();
    }
  }

  /**
   * Drain audio playback queue
   */
  private drainQueue(): void {
    if (!this.audioContext) return;

    const minimumBuffer = this.audioContext.sampleRate * 0.05; // 50ms
    if (this.bufferedSamples < minimumBuffer && this.playQueue.length > 0) {
      setTimeout(() => this.drainQueue(), 10);
      return;
    }

    if (this.playQueue.length === 0) {
      this.playing = false;
      return;
    }

    this.playing = true;
    const chunk = this.playQueue.shift()!;
    this.bufferedSamples -= chunk.length;

    const audioBuf = this.audioContext.createBuffer(1, chunk.length, this.audioContext.sampleRate);
    audioBuf.getChannelData(0).set(chunk);

    const source = this.audioContext.createBufferSource();
    source.buffer = audioBuf;

    if (this.outputComp) {
      source.connect(this.outputComp);
    }

    source.onended = () => {
      this.drainQueue();
    };

    source.start();
  }

  /**
   * Convert Float32 to Int16
   */
  private f32ToInt16(f32: Float32Array): Int16Array {
    const out = new Int16Array(f32.length);
    for (let i = 0; i < f32.length; i++) {
      out[i] = Math.max(-32768, Math.min(32767, f32[i] * 32768));
    }
    return out;
  }

  /**
   * Set output volume
   */
  setVolume(level: number): void {
    if (this.outputGain) {
      this.outputGain.gain.value = level;
    }
  }

  /**
   * Get current microphone level (0-100)
   */
  getMicLevel(): number {
    if (!this.micLevelElement) return 0;
    const width = this.micLevelElement.style.width;
    return parseInt(width) || 0;
  }
}
