import assert from 'node:assert';
import test from 'node:test';
import { fetchLatestRelease } from '../src/services/github.ts';

test('fetchLatestRelease fetches and resolves live release from GitHub API', async () => {
  const release = await fetchLatestRelease({ allowPrerelease: true });
  assert.ok(release, 'Release info should not be null');
  assert.strictEqual(release.version, 'v3.0.0');
  assert.strictEqual(release.isPrerelease, true);
  assert.strictEqual(release.apkAsset?.name, 'app-release.apk');
  assert.strictEqual(release.apkSizeFormatted, '51.3 MB');
  assert.strictEqual(
    release.downloadUrl,
    'https://github.com/MabelMoncy/TranscriberAppServerless/releases/download/v3.0.0/app-release.apk'
  );
  console.log('Live GitHub API release verified successfully:');
  console.log(`- Version: ${release.version}`);
  console.log(`- Pre-release: ${release.isPrerelease}`);
  console.log(`- APK Size: ${release.apkSizeFormatted}`);
  console.log(`- Download URL: ${release.downloadUrl}`);
});

