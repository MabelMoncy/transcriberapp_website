import { Download, FileCheck, ShieldCheck, Smartphone, Settings } from 'lucide-react';
import React from 'react';

export interface InstallStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tip?: string;
}

export const INSTALL_STEPS: InstallStep[] = [
  {
    stepNumber: 1,
    title: 'Download the APK',
    description: 'Click "Download for Android" on this page. The official app-release.apk file will download directly to your Android device.',
    icon: Download,
    tip: 'Direct browser download without external sign-ups.',
  },
  {
    stepNumber: 2,
    title: 'Open the Downloaded APK',
    description: 'Pull down your notification shade or open your "Downloads" folder, then tap on the downloaded app-release.apk file.',
    icon: FileCheck,
    tip: 'Locate the file in Chrome downloads or your Files app.',
  },
  {
    stepNumber: 3,
    title: 'Allow Unknown Apps (If Prompted)',
    description: 'If Android prompts that your browser does not have permission to install unknown apps, tap "Settings" and toggle "Allow from this source".',
    icon: ShieldCheck,
    tip: 'This is standard Android security for apps outside Google Play. Only allow for your trusted browser.',
  },
  {
    stepNumber: 4,
    title: 'Confirm Installation',
    description: 'Return to the installation prompt and tap "Install". The package installer will verify and install Audio Transcriber.',
    icon: Smartphone,
    tip: 'Installation takes just a few seconds.',
  },
  {
    stepNumber: 5,
    title: 'Launch & Configure Your Key',
    description: 'Open Audio Transcriber from your app drawer. Enter your Google Gemini API key during the initial setup to activate AI transcription.',
    icon: Settings,
    tip: 'You can generate a free Gemini API key from Google AI Studio.',
  },
];

