# Audio Transcriber — Official Website

> **"Every voice deserves to be understood."**  
> Official, production-ready website for Audio Transcriber, an accessibility-first Android application that converts WhatsApp voice messages and supported audio files into readable text in your language.

---

## 🌟 Overview & Accessibility Mission

Audio Transcriber was created to eliminate communication barriers for hearing-impaired people, as well as anyone who finds listening to audio messages challenging. It is particularly focused on regional language equity (such as Malayalam, Hindi, and others) where standard platform tools fall short.

The website follows a premium, minimal **Light Theme (White + Blue)** inspired by Apple product designs and modern healthcare/accessibility technology.

---

## 🛠️ Technology Stack

- **React 18** with **TypeScript**
- **Vite 6** (Fast build tool & dev server)
- **Tailwind CSS 3** (Custom White & Blue palette)
- **Lucide React** (Accessible, crisp UI icons)
- **Framer Motion** & Custom Tailwind transitions
- **Vercel** deployment compatibility (configured with `vercel.json`)

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js `v18+` (Tested on `v24.22.1`)
- npm `v9+` (Tested on `v12.2.1`)

### 2. Installation
```bash
npm install
```

### 3. Local Development
```bash
npm run dev
```
The site will run at `http://localhost:5173`.

### 4. Code Quality & Automated Tests
```bash
# Run ESLint check
npm run lint

# Run TypeScript type check
npm run typecheck

# Run automated tests
npm test
```

### 5. Production Build & Preview
```bash
npm run build
npm run preview
```
Output files are generated in `dist/`.

---

## 🛡️ CI/CD Pipelines & Security Workflows

The repository includes a comprehensive GitHub Actions and security suite in `.github/`:

1. **Continuous Integration (`.github/workflows/ci.yml`)**:
   - Triggers on every `push` and `pull_request` to `main`.
   - Node matrix validation (`20.x` and `22.x`).
   - Runs `npm run lint`, `npm run typecheck`, and `npm test`.
   - Verifies production bundle creation and validates output artifacts (`dist/index.html`).
2. **Security & Vulnerability Scans (`.github/workflows/security.yml`)**:
   - Dependency vulnerability checks (`npm audit --audit-level=high`).
   - GitHub **CodeQL** static code analysis scanning for injection or malicious code patterns.
   - Secret scanning to prevent accidental credential or API key leaks.
3. **Continuous Deployment (`.github/workflows/deploy.yml`)**:
   - Automated deployment to **Vercel** production on merge to `main` (using `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID`).
   - Built-in GitHub Pages fallback deployment.
4. **Dependabot Automated Updates (`.github/dependabot.yml`)**:
   - Weekly automated security and version dependency updates for npm packages.
   - Monthly version updates for GitHub Actions.
   - Grouped dependencies to minimize notification noise.
5. **Release & Download Healthcheck (`.github/workflows/healthcheck.yml`)**:
   - Daily scheduled healthcheck verifying that the GitHub Releases API and direct `app-release.apk` link are reachable and responding.

---

## 📱 Direct APK Download Architecture

When a visitor clicks **"Download for Android"**:
1. The app queries the GitHub Releases API: `https://api.github.com/repos/MabelMoncy/TranscriberAppServerless/releases`.
2. It excludes draft releases and identifies the latest public release (supporting pre-releases like `v3.0.0`).
3. It locates the `app-release.apk` asset and extracts its `browser_download_url`.
4. It initiates the direct download in the user's browser without navigating away from the website.
5. An interactive post-download guide displays next steps for installing on Android, including how to handle Android's standard "Install unknown apps" security prompt.
6. If GitHub's unauthenticated API rate-limit is encountered, verified fallback metadata ensures download functionality remains uninterrupted.

---

## 🎨 Asset Replacement Guide

### 1. Replacing the Logo
To update the logo across the entire website:
- Place your official logo image at:
  ```
  public/images/logo.png
  ```
- The `<Logo />` component (`src/components/Logo.tsx`) automatically detects and renders this image with proper scaling and aspect ratio.
- If the file is missing or fails to load, a polished fallback icon and text badge render automatically with zero broken image icons.

### 2. Replacing the 5 App Screenshots
To update the app showcase screenshots:
1. **Home Screen**: replace `public/images/app-home.png`
2. **Audio Upload Screen**: replace `public/images/audio-upload.png`
3. **Malayalam Transcription**: replace `public/images/malayalam-transcription.png`
4. **Hindi Transcription**: replace `public/images/hindi-transcription.png`
5. **History Screen**: replace `public/images/history.png`

All screenshots are displayed inside realistic smartphone frames (`src/components/PhoneMockup.tsx`) with automatic loading and error fallback states.

---

## 🚢 Deploying to Vercel

### Option 1: Deploy with Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: Connect via GitHub
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework Preset: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click **Deploy**.

---

## 🔒 Privacy & Architecture Notes

- **Bring Your Own Key (BYOK)**: Audio Transcriber Android app connects directly to Google Gemini API using the user's own key.
- **Local SQLite History**: Saved transcripts remain strictly stored in local device SQLite storage.
- **No Cloud Tracking**: There are no private tracking servers, profiling databases, or monetized data harvesting.

