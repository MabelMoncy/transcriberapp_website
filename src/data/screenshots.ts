export interface ScreenshotItem {
  id: string;
  stepNumber: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  imageSrc: string;
  placeholderLabel: string;
  badge: string;
  description: string;
  accentColor: string;
  tags?: string[];
}

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'splash-screen',
    stepNumber: 1,
    title: 'Splash Screen',
    shortTitle: 'Splash',
    subtitle: 'Fast App Initialization',
    imageSrc: '/images/splash_screen.jpeg',
    placeholderLabel: '1. Splash Screen',
    badge: '1. Launch',
    description: 'Clean startup splash screen presenting Audio Transcriber and initializing speech recognition models instantly.',
    accentColor: '#2563EB',
    tags: ['Startup', 'Branding', 'Fast Load'],
  },
  {
    id: 'home-screen',
    stepNumber: 2,
    title: 'Home Screen',
    shortTitle: 'Home',
    subtitle: 'Central Action Hub',
    imageSrc: '/images/home_screen.jpeg',
    placeholderLabel: '2. Home Screen',
    badge: '2. Dashboard',
    description: 'Intuitive primary screen displaying options to transcribe WhatsApp voice notes, record live audio, and access your saved transcripts.',
    accentColor: '#1D4ED8',
    tags: ['Dashboard', 'Audio Import', 'WhatsApp Ready'],
  },
  {
    id: 'processing',
    stepNumber: 3,
    title: 'Processing Screen',
    shortTitle: 'Processing',
    subtitle: 'Google Gemini AI Analysis',
    imageSrc: '/images/processing.jpeg',
    placeholderLabel: '3. Processing Screen',
    badge: '3. AI Engine',
    description: 'Real-time processing indicator while Google Gemini models analyze the audio note and transcribe regional dialect nuances.',
    accentColor: '#0EA5E9',
    tags: ['Gemini AI', 'Speech-to-Text', 'Real-time'],
  },
  {
    id: 'successful-transcription',
    stepNumber: 4,
    title: 'Successful Transcription',
    shortTitle: 'Success',
    subtitle: 'Clear, Punctuation-Aware Text',
    imageSrc: '/images/successful_transcription.jpeg',
    placeholderLabel: '4. Successful Transcription',
    badge: '4. Output',
    description: 'Crisp transcription rendered in clear native script, allowing users to effortlessly read what was spoken in the voice message.',
    accentColor: '#10B981',
    tags: ['Native Script', 'Accurate Punctuation', 'High Contrast'],
  },
  {
    id: 'history',
    stepNumber: 5,
    title: 'History Screen',
    shortTitle: 'History',
    subtitle: 'Offline Local SQLite Archive',
    imageSrc: '/images/history.jpeg',
    placeholderLabel: '5. History Screen',
    badge: '5. Local Storage',
    description: 'Review, search, and browse all previous voice notes stored in local SQLite storage without needing active internet access.',
    accentColor: '#6366F1',
    tags: ['SQLite', 'Offline Access', 'Searchable'],
  },
  {
    id: 'transcription-share-and-review',
    stepNumber: 6,
    title: 'Share & Review Screen',
    shortTitle: 'Share',
    subtitle: 'One-Tap Copy & Instant Sharing',
    imageSrc: '/images/transcription_share_and_review_screen.jpeg',
    placeholderLabel: '6. Share & Review',
    badge: '6. Export',
    description: 'Easily review the completed text, copy to clipboard, or share directly back to WhatsApp contacts and messaging apps.',
    accentColor: '#3B82F6',
    tags: ['Clipboard Copy', 'WhatsApp Share', 'Multi-app'],
  },
  {
    id: 'live-recording',
    stepNumber: 7,
    title: 'Live Recording',
    shortTitle: 'Record',
    subtitle: 'Direct In-App Microphone Capture',
    imageSrc: '/images/live_recording.jpeg',
    placeholderLabel: '7. Live Recording',
    badge: '7. Voice Capture',
    description: 'Record spoken audio directly inside the application for real-time transcription of in-person conversations or voice memos.',
    accentColor: '#EF4444',
    tags: ['Microphone', 'Direct Capture', 'One-Tap'],
  },
  {
    id: 'deletion-screen',
    stepNumber: 8,
    title: 'Deletion & Privacy Screen',
    shortTitle: 'Delete',
    subtitle: 'Complete Local Data Control',
    imageSrc: '/images/deletion_screen.jpeg',
    placeholderLabel: '8. Deletion Screen',
    badge: '8. Privacy',
    description: 'Manage your privacy with full control to delete individual voice notes or purge past transcription histories whenever you choose.',
    accentColor: '#64748B',
    tags: ['Privacy Control', 'Clear History', 'Local Purge'],
  },
];
