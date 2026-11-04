export interface ScreenshotItem {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  placeholderLabel: string;
  badge: string;
  description: string;
  accentColor: string;
}

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'app-home',
    title: 'Home Screen',
    subtitle: 'Intuitive Dashboard & Quick Actions',
    imageSrc: '/images/app-home.png',
    placeholderLabel: 'App Home Screen',
    badge: 'Overview',
    description: 'Clean interface designed for quick access to audio importing, real-time recording, and recent voice message transcriptions.',
    accentColor: '#2563EB',
  },
  {
    id: 'audio-upload',
    title: 'Audio Upload & Share',
    subtitle: 'Direct WhatsApp Share & OPUS Import',
    imageSrc: '/images/audio-upload.png',
    placeholderLabel: 'Audio Upload Screen',
    badge: 'Import',
    description: 'Seamless integration with WhatsApp voice notes and OPUS audio files directly via Android system share sheet.',
    accentColor: '#1D4ED8',
  },
  {
    id: 'malayalam-transcription',
    title: 'Malayalam Transcription',
    subtitle: 'Regional Language Accuracy',
    imageSrc: '/images/malayalam-transcription.png',
    placeholderLabel: 'Malayalam Transcription',
    badge: 'Regional Script',
    description: 'High-fidelity Malayalam voice note conversion into readable native script with accurate colloquial understanding.',
    accentColor: '#0EA5E9',
  },
  {
    id: 'hindi-transcription',
    title: 'Hindi Transcription',
    subtitle: 'Devenagari & Conversational Clarity',
    imageSrc: '/images/hindi-transcription.png',
    placeholderLabel: 'Hindi Transcription',
    badge: 'Multilingual',
    description: 'Crisp Hindi transcription tailored for everyday conversational tone and regional dialectal variations.',
    accentColor: '#3B82F6',
  },
  {
    id: 'history',
    title: 'Transcription History',
    subtitle: 'Offline Local SQLite Archive',
    imageSrc: '/images/history.png',
    placeholderLabel: 'History Screen',
    badge: 'Local SQLite',
    description: 'Review, search, copy, or re-share previous voice notes anytime from secure on-device SQLite storage.',
    accentColor: '#4F46E5',
  },
];

