import { 
  MessageSquare, 
  Sparkles, 
  Languages, 
  Mic, 
  History, 
  Share2, 
  SunMoon, 
  Database 
} from 'lucide-react';
import React from 'react';

export interface Feature {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  details: string[];
  tag?: string;
}

export const FEATURES: Feature[] = [
  {
    id: 'whatsapp-audio',
    icon: MessageSquare,
    title: 'WhatsApp Audio Support',
    description: 'Directly import WhatsApp voice notes and supported audio formats without cumbersome conversion.',
    details: [
      'Native OPUS audio format compatibility',
      'Direct file sharing from WhatsApp into the app',
      'Fast extraction and audio processing',
    ],
    tag: 'Core Integration',
  },
  {
    id: 'gemini-ai',
    icon: Sparkles,
    title: 'AI-Powered Transcription',
    description: 'Transform complex spoken audio into accurate, punctuation-aware, readable text using Google Gemini models.',
    details: [
      'Powered by state-of-the-art Google Gemini models',
      'Understands colloquial accents and speech nuances',
      'Clean punctuation and formatted text generation',
    ],
    tag: 'AI Powered',
  },
  {
    id: 'regional-languages',
    icon: Languages,
    title: 'Multiple Language Support',
    description: 'Engineered specifically to understand regional languages where standard voice-to-text often falls short.',
    details: [
      'Regional Indian language capabilities (e.g. Malayalam, Hindi, and more)',
      'Configurable language target selection',
      'Built for multilingual and dialectal voice messages',
    ],
    tag: 'Multilingual',
  },
  {
    id: 'audio-recording',
    icon: Mic,
    title: 'Direct Audio Recording',
    description: 'Record spoken audio directly inside the application for instant on-device capture and transcription.',
    details: [
      'One-tap in-app voice capture',
      'Real-time recording visualizer',
      'Immediate transcription handoff',
    ],
  },
  {
    id: 'transcription-history',
    icon: History,
    title: 'Transcription History',
    description: 'Easily access, reread, and review all your previously generated transcriptions at any time.',
    details: [
      'Chronological transcription archive',
      'Instant search and quick reference',
      'Retain essential notes and instructions',
    ],
  },
  {
    id: 'copy-and-share',
    icon: Share2,
    title: 'Copy & Instant Share',
    description: 'Quickly copy transcribed text to clipboard or share directly back to WhatsApp, notes, or messaging apps.',
    details: [
      'One-click clipboard copy with feedback',
      'Android system share sheet integration',
      'Export formatted text effortlessly',
    ],
  },
  {
    id: 'app-themes',
    icon: SunMoon,
    title: 'Dark & Light App Themes',
    description: 'Personalize your reading experience in the Android app with comfortable dark and light interface modes.',
    details: [
      'High-contrast readability options in the Android app',
      'Gentle on the eyes for extended reading',
      'Seamless theme switching',
    ],
    tag: 'Android App Feature',
  },
  {
    id: 'local-history',
    icon: Database,
    title: 'Local SQLite Storage',
    description: 'Your saved transcription history stays on your device using local SQLite database storage.',
    details: [
      'Transcriptions saved locally on your device',
      'Fast, offline access to past transcripts',
      'No cloud database tracking of your notes',
    ],
    tag: 'Privacy Focused',
  },
];

