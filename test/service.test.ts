import assert from 'node:assert';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import { 
  parseRelease, 
  formatFileSize, 
  formatDate, 
  TARGET_APK_FILENAME,
  REPO_OWNER,
  REPO_NAME,
  FALLBACK_RELEASES_PAGE
} from '../src/services/github.ts';
import { GitHubRelease } from '../src/types/release.ts';

test('Target constants match repository specification', () => {
  assert.strictEqual(REPO_OWNER, 'MabelMoncy');
  assert.strictEqual(REPO_NAME, 'TranscriberAppServerless');
  assert.strictEqual(TARGET_APK_FILENAME, 'app-release.apk');
  assert.strictEqual(FALLBACK_RELEASES_PAGE, 'https://github.com/MabelMoncy/TranscriberAppServerless/releases');
});

test('formatFileSize correctly formats bytes into MB', () => {
  assert.strictEqual(formatFileSize(53834584), '51.3 MB');
  assert.strictEqual(formatFileSize(1048576), '1.0 MB');
  assert.strictEqual(formatFileSize(0), 'Unknown size');
  assert.strictEqual(formatFileSize(-10), 'Unknown size');
});

test('formatDate correctly formats ISO strings', () => {
  const formatted = formatDate('2026-10-16T13:31:17Z');
  assert.match(formatted, /Oct 16, 2026/);
  assert.strictEqual(formatDate('invalid-date'), 'Recently');
});

test('parseRelease handles GitHub v3.0.0 pre-release payload accurately', () => {
  const mockRelease: GitHubRelease = {
    id: 414995904,
    tag_name: 'v3.0.0',
    name: 'Whatsapp Voice message Transcriber App - Latest Version Version 3 ',
    draft: false,
    prerelease: true,
    created_at: '2026-05-27T18:50:30Z',
    published_at: '2026-10-16T13:31:17Z',
    html_url: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/tag/v3.0.0',
    body: '## Overview\nThird release',
    assets: [
      {
        id: 647427541,
        name: 'app-release.apk',
        size: 53834584,
        content_type: 'application/vnd.android.package-archive',
        state: 'uploaded',
        browser_download_url: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/download/v3.0.0/app-release.apk',
        created_at: '2026-10-16T13:29:35Z',
        updated_at: '2026-10-16T13:30:10Z',
      }
    ]
  };

  const parsed = parseRelease(mockRelease);
  assert.strictEqual(parsed.version, 'v3.0.0');
  assert.strictEqual(parsed.isPrerelease, true);
  assert.strictEqual(parsed.apkSizeFormatted, '51.3 MB');
  assert.strictEqual(parsed.downloadUrl, 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/download/v3.0.0/app-release.apk');
  assert.strictEqual(parsed.apkAsset?.name, 'app-release.apk');
  assert.strictEqual(parsed.releasePageUrl, 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/tag/v3.0.0');
});

test('parseRelease handles missing APK gracefully without crashing', () => {
  const emptyRelease: GitHubRelease = {
    id: 12345,
    tag_name: 'v2.0.0',
    name: 'v2.0.0 without APK',
    draft: false,
    prerelease: false,
    created_at: '2026-01-01T00:00:00Z',
    published_at: '2026-01-01T00:00:00Z',
    html_url: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/tag/v2.0.0',
    body: 'no assets',
    assets: []
  };

  const parsed = parseRelease(emptyRelease);
  assert.strictEqual(parsed.version, 'v2.0.0');
  assert.strictEqual(parsed.isPrerelease, false);
  assert.strictEqual(parsed.apkAsset, null);
  assert.strictEqual(parsed.apkVariants.length, 0);
  assert.strictEqual(parsed.downloadUrl, null);
});

test('parseRelease orders multi-APK variants (arm64-v8a, armeabi-v7a, universal)', () => {
  const multiApkRelease: GitHubRelease = {
    id: 999,
    tag_name: 'v3.0.2',
    name: 'v3.0.2',
    draft: false,
    prerelease: true,
    created_at: '2026-12-06T07:24:48Z',
    published_at: '2026-12-06T07:24:48Z',
    html_url: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/tag/v3.0.2',
    body: '',
    assets: [
      {
        id: 3,
        name: 'app-release.apk',
        size: 53786102,
        content_type: 'application/vnd.android.package-archive',
        state: 'uploaded',
        browser_download_url: 'https://example.com/app-release.apk',
        created_at: '2026-12-06T07:24:48Z',
        updated_at: '2026-12-06T07:24:48Z',
      },
      {
        id: 2,
        name: 'app-armeabi-v7a-release.apk',
        size: 17352888,
        content_type: 'application/vnd.android.package-archive',
        state: 'uploaded',
        browser_download_url: 'https://example.com/app-armeabi-v7a-release.apk',
        created_at: '2026-12-06T07:24:48Z',
        updated_at: '2026-12-06T07:24:48Z',
      },
      {
        id: 1,
        name: 'app-arm64-v8a-release.apk',
        size: 19601852,
        content_type: 'application/vnd.android.package-archive',
        state: 'uploaded',
        browser_download_url: 'https://example.com/app-arm64-v8a-release.apk',
        created_at: '2026-12-06T07:24:48Z',
        updated_at: '2026-12-06T07:24:48Z',
      },
    ],
  };

  const parsed = parseRelease(multiApkRelease);
  assert.strictEqual(parsed.apkVariants.length, 3);
  assert.strictEqual(parsed.apkVariants[0].asset.name, 'app-arm64-v8a-release.apk');
  assert.strictEqual(parsed.apkVariants[0].isRecommended, true);
  assert.strictEqual(parsed.apkVariants[1].asset.name, 'app-armeabi-v7a-release.apk');
  assert.strictEqual(parsed.apkVariants[2].asset.name, 'app-release.apk');
  assert.strictEqual(parsed.apkAsset?.name, 'app-arm64-v8a-release.apk');
});

test('All required image assets exist on disk', () => {
  const requiredFiles = [
    'public/favicon.svg',
    'public/images/logo.jpeg',
    'public/images/og-image.jpeg',
    'public/images/splash_screen.jpeg',
    'public/images/home_screen.jpeg',
    'public/images/processing.jpeg',
    'public/images/successful_transcription.jpeg',
    'public/images/history.jpeg',
    'public/images/transcription_share_and_review_screen.jpeg',
    'public/images/live_recording.jpeg',
    'public/images/deletion_screen.jpeg',
  ];

  for (const relPath of requiredFiles) {
    const fullPath = path.resolve(relPath);
    assert.ok(fs.existsSync(fullPath), `Missing required asset: ${relPath}`);
    const stat = fs.statSync(fullPath);
    assert.ok(stat.size > 0, `Asset is empty: ${relPath}`);
  }
});

