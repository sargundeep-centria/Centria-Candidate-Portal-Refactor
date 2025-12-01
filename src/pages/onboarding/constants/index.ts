import { DeckConfig, AgentPhase } from '../types';

const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID || '';

export const AGENTS: Record<AgentPhase, string> = {
  beforeVideos: assistantId,
  afterDeck1: assistantId,
  afterDeck2: assistantId,
  afterDeck3: assistantId
} as const;

export const AGENT_LABELS: Record<AgentPhase, string> = {
  beforeVideos: 'Welcome',
  afterDeck1: 'Deck 2 Guide',
  afterDeck2: 'Deck 3 Guide',
  afterDeck3: 'Wrap-up'
};

export const DECK_CONFIGS: DeckConfig[] = [
  {
    id: 'deck1',
    title: '1) Kronos & I‑9',
    videoUrl: '/videos/deck1/pt1.mp4',
    steps: [
      {
        step: 0,
        title: 'Kronos & I‑9 Introduction Video',
        content: 'This introductory video must finish before you can continue.',
        isIntro: true,
      },
      {
        step: 1,
        title: 'Welcome to Kronos & I‑9',
        content: 'In this section, we\'ll cover how to log into Kronos and complete section one of your I‑9.',
      },
      {
        step: 2,
        title: 'Accessing Kronos',
        content: 'Use your assigned Kronos ID and UPN to sign in. If you have issues, we\'ll help troubleshoot in Discussion mode.',
      },
      {
        step: 3,
        title: 'I‑9 Section One',
        content: 'Please complete section one in Kronos. For acceptable documents, consult the USCIS resource below.',
        requiresAcknowledgment: true,
        acknowledgmentId: 'uscisAck',
        links: [
          {
            url: 'https://www.uscis.gov/i-9-central/form-i-9-acceptable-documents',
            text: 'USCIS: Acceptable Documents'
          }
        ]
      },
    ],
  },
  {
    id: 'deck2',
    title: '2) Tech Connect',
    videoUrl: '/videos/deck2/pt2.mp4',
    steps: [
      {
        step: 0,
        title: 'Tech Connect Introduction Video',
        content: 'Please watch the full video before proceeding.',
        isIntro: true,
      },
      {
        step: 1,
        title: 'Tech Connect App',
        content: 'We\'ll help you download Tech Connect and set your work availability.',
      },
      {
        step: 2,
        title: 'Download & Sign In',
        content: 'Download from your device\'s app store. Sign in using your work credentials.',
      },
      {
        step: 3,
        title: 'Set Availability',
        content: 'Enter your preferred work hours and preferences. Say "I\'m done" when complete.',
      },
    ],
  },
  {
    id: 'deck3',
    title: '3) Schedule Call',
    videoUrl: '/videos/deck3/pt3.mp4',
    steps: [
      {
        step: 0,
        title: 'Schedule Call Introduction Video',
        content: 'Watch this short overview before continuing.',
        isIntro: true,
      },
      {
        step: 1,
        title: 'Schedule Your Verification Call',
        content: 'Use the link to schedule your one‑on‑one verification call with our onboarding coordinator.',
      },
      {
        step: 2,
        title: 'Calendly Link',
        content: 'If Calendly is unavailable, we\'ll provide an alternate scheduling method.',
        links: [
          {
            url: '#',
            text: 'Open Calendly (placeholder)'
          }
        ]
      },
      {
        step: 3,
        title: 'Final Reminders',
        content: 'Please complete your DocuSign packet before your verification call. Once all tasks are done, we\'ll update your status in Care Connect automatically.',
      },
    ],
  },
];

export const STORAGE_KEY = 'oliver_onboarding_progress_v1';
export const DEMO_SKIP_INTROS_KEY = 'demo_skip_intros';

// VAPI Configuration
export const VAPI_CONFIG = {
  PUBLIC_KEY: import.meta.env.VITE_VAPI_PUBLIC_KEY || '',
  ASSISTANT_ID: import.meta.env.VITE_VAPI_ASSISTANT_ID || ''
} as const;