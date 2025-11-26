import { useState, useEffect, useRef, useCallback } from 'react';
import { useOnboardingContext } from '../context/OnboardingContext';
import { AGENTS, AGENT_LABELS, VAPI_CONFIG } from '../constants';
import { AgentPhase, TranscriptEntry } from '../types';

// Declare VAPI types for TypeScript
declare global {
  interface Window {
    vapiInstance?: any;
  }
}

export function useVapi() {
  const { state, dispatch } = useOnboardingContext();
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);

  const addTranscript = useCallback((role: 'user' | 'assistant', text: string) => {
    const newEntry: TranscriptEntry = {
      id: Date.now().toString(),
      role,
      text,
      timestamp: new Date(),
    };
    setTranscript(prev => [...prev, newEntry]);
  }, []);

  const setupVapiHandlers = useCallback((vapi: any) => {
    if (!vapi) return;

    // Speech events
    vapi.on('speech-start', () => {
      console.log('[VAPI] Speech started (user speaking)');
    });

    vapi.on('speech-end', () => {
      console.log('[VAPI] Speech ended');
    });

    // Call events
    vapi.on('call-start', () => {
      console.log('[VAPI] Call started successfully');
      setIsConnected(true);
    });

    vapi.on('call-end', () => {
      console.log('[VAPI] Call ended');
      setIsConnected(false);
      setIsMuted(false);
    });

    // Error events
    vapi.on('error', (error: any) => {
      console.error('[VAPI ERROR]', error);
      
      let errorMsg = '';
      try {
        errorMsg = error?.message || error?.error || error?.errorMsg || '';
        if (typeof errorMsg !== 'string') {
          errorMsg = JSON.stringify(error);
        }
      } catch {
        errorMsg = 'Unknown error';
      }

      // Don't show toast for normal call termination
      if (errorMsg.includes('Meeting has ended') || errorMsg.includes('ejection')) {
        console.log('[VAPI] Call ended normally');
        return;
      }
    });

    // Volume events
    vapi.on('volume-level', (level: number) => {
      setMicLevel(Math.min(100, level * 100));
    });

    // Transcript events
    vapi.on('message', (message: any) => {
      if (message.type === 'transcript' && message.transcriptType === 'final') {
        const role = message.role || 'unknown';
        const text = message.transcript || '';
        
        if (role === 'user' || role === 'assistant') {
          addTranscript(role, text);
        }
      }
    });
  }, [addTranscript]);

  const startAssistant = useCallback(async (phase: AgentPhase, kickoffMessage?: string) => {
    try {
      // Cleanup existing instance
      const existingVapi = window.vapiInstance;
      if (existingVapi) {
        try {
          if (typeof existingVapi.stop === 'function') {
            existingVapi.stop();
          }
          await new Promise(resolve => setTimeout(resolve, 300));
        } catch (err) {
          console.warn('Error stopping existing VAPI instance:', err);
        }
        window.vapiInstance = undefined;
      }

      // Import VAPI dynamically
      const { default: Vapi } = await import('@vapi-ai/web');
      
      // Validate environment variables
      if (!VAPI_CONFIG.PUBLIC_KEY || !VAPI_CONFIG.ASSISTANT_ID) {
        throw new Error('VAPI configuration missing. Please check your .env file.');
      }

      // Create new instance with public key from environment
      const vapi = new Vapi(VAPI_CONFIG.PUBLIC_KEY);
      window.vapiInstance = vapi;
      
      // Set up handlers
      setupVapiHandlers(vapi);
      
      // Update agent phase
      dispatch({ type: 'SET_AGENT_PHASE', payload: phase });

      const assistantId = VAPI_CONFIG.ASSISTANT_ID;
      console.log('[VAPI] Starting call with assistant:', assistantId);
      console.log('[VAPI] Agent phase:', phase);
      
      if (kickoffMessage) {
        console.log('[VAPI] Kickoff message:', kickoffMessage);
      }

      await vapi.start(assistantId);
      
    } catch (err) {
      console.error('Failed to start assistant:', err);
      throw err;
    }
  }, [dispatch, setupVapiHandlers]);

  const stopAssistant = useCallback(() => {
    const vapi = window.vapiInstance;
    if (vapi && typeof vapi.stop === 'function') {
      vapi.stop();
      window.vapiInstance = undefined;
      dispatch({ type: 'SET_AGENT_PHASE', payload: null });
    }
  }, [dispatch]);

  const toggleMute = useCallback(() => {
    const vapi = window.vapiInstance;
    if (!vapi) return;

    try {
      if (typeof vapi.mute === 'function' && typeof vapi.unmute === 'function') {
        if (isMuted) {
          vapi.unmute();
        } else {
          vapi.mute();
        }
        setIsMuted(!isMuted);
      }
    } catch (err) {
      console.error('Error toggling mute:', err);
    }
  }, [isMuted]);

  const sendMessage = useCallback((message: string) => {
    const vapi = window.vapiInstance;
    if (!vapi) return;

    try {
      if (typeof vapi.send === 'function') {
        vapi.send({ role: 'system', content: message });
      }
    } catch (err) {
      console.error('Error sending message:', err);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAssistant();
    };
  }, [stopAssistant]);

  return {
    isConnected,
    isMuted,
    micLevel,
    transcript,
    startAssistant,
    stopAssistant,
    toggleMute,
    sendMessage,
    clearTranscript: () => setTranscript([]),
  };
}