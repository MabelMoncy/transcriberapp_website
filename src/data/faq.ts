export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'what-is-audio-transcriber',
    question: 'What is Audio Transcriber?',
    answer: 'Audio Transcriber is an open-source Android application designed to convert voice messages (including WhatsApp voice notes and OPUS audio files) into clear, readable text. It was created with an accessibility-first mission to help hearing-impaired individuals and anyone who finds listening to audio messages challenging, especially in regional languages.',
    category: 'General',
  },
  {
    id: 'how-to-transcribe-whatsapp',
    question: 'How do I transcribe WhatsApp voice messages?',
    answer: 'In WhatsApp, select the voice note you want to transcribe, tap the "Share" icon, and choose "Audio Transcriber" from the Android share sheet. Alternatively, you can save the audio file and import it directly inside the app, or record live audio within Audio Transcriber.',
    category: 'Usage',
  },
  {
    id: 'regional-language-support',
    question: 'Does it support regional languages?',
    answer: 'Yes. Audio Transcriber is built specifically to address the gap in regional language voice transcription. Using Google Gemini models, it supports languages such as Malayalam, Hindi, and other regional languages. You can select your preferred target transcription language inside the application.',
    category: 'Features',
  },
  {
    id: 'gemini-api-key-requirement',
    question: 'Do I need a Gemini API key?',
    answer: 'Yes. Audio Transcriber operates on a Bring Your Own Key (BYOK) model. To transcribe audio, you provide your own Google Gemini API key in the app settings. You can obtain an API key directly from Google AI Studio. Depending on Google\'s terms, free tier usage or standard API quotas and billing may apply according to your Google Cloud account.',
    category: 'Setup & Privacy',
  },
  {
    id: 'is-application-free',
    question: 'Is the application free?',
    answer: 'Audio Transcriber itself is open source and 100% free to download and use. Because transcription uses Google Gemini models via your personal API key, any API costs or limits depend entirely on your own Google AI Studio account plan and Google\'s prevailing pricing tiers.',
    category: 'Pricing',
  },
  {
    id: 'where-history-stored',
    question: 'Where is transcription history stored?',
    answer: 'Your saved transcription history is stored locally on your device using an embedded SQLite database. Transcripts saved in your history remain on your phone for quick offline review and are not uploaded to a private app server or third-party cloud database.',
    category: 'Setup & Privacy',
  },
  {
    id: 'how-to-install-apk',
    question: 'How do I install the APK?',
    answer: 'Click "Download for Android" on this website to directly download app-release.apk. Once downloaded, open the file from your notification bar or Downloads folder. If prompted by Android, grant permission to "Install unknown apps" for your browser, then tap "Install" and follow the on-screen setup.',
    category: 'Installation',
  },
  {
    id: 'android-installation-warning',
    question: 'Why does Android display an installation warning?',
    answer: 'Android displays a standard security warning whenever you install an application directly from an APK file outside the Google Play Store (sideloading). This is a built-in Android safeguard. Audio Transcriber is transparent, open source, and available for code review on GitHub. You only need to enable installation permission for your specific browser or file manager during the install process.',
    category: 'Installation',
  },
];

