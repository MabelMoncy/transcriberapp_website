import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf8');

const routes = [
  {
    route: 'privacy',
    url: 'https://audiotranscriberapp.vercel.app/privacy',
    title: 'Privacy Policy & Transparency Architecture — Audio Transcriber',
    description:
      'Learn how Audio Transcriber protects your privacy with a Bring Your Own Key (BYOK) Gemini API architecture, local SQLite history storage, and zero tracking or ad SDKs.',
    breadcrumbName: 'Privacy Policy',
    noscriptHtml: `
      <main>
        <h1>Privacy Policy &amp; Security Architecture — Audio Transcriber</h1>
        <p>Audio Transcriber operates without a centralized backend server, tracking cookies, or ad SDKs. Audio is sent directly to Google Gemini API endpoints via HTTPS using your personal API key (BYOK), and transcription history is stored locally on your device in SQLite.</p>
        <p><a href="/">Back to Audio Transcriber Home</a> | <a href="/changelog">Changelog</a></p>
      </main>`,
  },
  {
    route: 'changelog',
    url: 'https://audiotranscriberapp.vercel.app/changelog',
    title: 'Changelog & Releases — Audio Transcriber for Android',
    description:
      'Latest updates, release notes, and APK builds for Audio Transcriber for Android, including WhatsApp share-sheet integration, OPUS support, and Google Gemini multilingual transcription.',
    breadcrumbName: 'Changelog & Releases',
    noscriptHtml: `
      <main>
        <h1>Changelog &amp; Updates — Audio Transcriber</h1>
        <p>Track the latest release updates, accessibility improvements, and Android APK builds for Audio Transcriber.</p>
        <p><a href="/">Back to Audio Transcriber Home</a> | <a href="/privacy">Privacy Policy</a></p>
      </main>`,
  },
];

for (const item of routes) {
  let html = baseHtml;

  // Replace <title> and primary title meta
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${item.title}</title>`);
  html = html.replace(
    /<meta name="title" content="[^"]*"\s*\/>/,
    `<meta name="title" content="${item.title}" />`
  );

  // Replace description
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${item.description}" />`
  );

  // Replace canonical
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${item.url}" />`
  );

  // Replace Open Graph tags
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${item.url}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${item.title}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${item.description}" />`
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta name="twitter:url" content="[^"]*"\s*\/>/,
    `<meta name="twitter:url" content="${item.url}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${item.title}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${item.description}" />`
  );

  // Inject BreadcrumbList structured data before </head>
  const breadcrumbSchema = `
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://audiotranscriberapp.vercel.app/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "${item.breadcrumbName}",
          "item": "${item.url}"
        }
      ]
    }
    </script>
  </head>`;
  html = html.replace('</head>', breadcrumbSchema);

  // Replace <noscript> block if present
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>${item.noscriptHtml}\n    </noscript>`
  );

  const routeDir = path.join(distDir, item.route);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
  console.log(`Generated static route: dist/${item.route}/index.html`);
}

