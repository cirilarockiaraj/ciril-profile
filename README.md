# Ciril Arockiaraj S — Portfolio (React + Vite)

Existing portfolio UI migrated from Create React App/CRACO to Vite. React Router now has a single BrowserRouter with the GitHub Pages base path `/ciril-profile/`. All seven pages are retained. Old `#/about` style bookmarks are converted to clean paths. The build generates HTML entry files for each route so direct access and refresh work on GitHub Pages. These are SPA entry files, not server-rendered page content.

## Prerequisites

Node.js 22+ and npm. The original CRA lockfiles were removed; `npm install` generates a fresh Vite-compatible lockfile. Commit the new lockfile after verifying the build.

## Local setup

```bash
npm install
npm run dev
```

Open http://localhost:5173/ciril-profile/.

## AI resume assistant (optional local service)

The system prompt is constructed on the server using `public/resume.md` (the sole resume context for chat). The server reads the file on every local request; the Cloudflare Worker bundles it at deployment, so redeploy the Worker when the resume changes. The existing visual resume and project cards still use `src/data/portfolio.json`; they are not automatically synchronized.

Copy `.env.server.example` to `.env.server` and set GROQ_API_KEY to a key from the Groq console. Never commit this file. The original archive contained client-accessible AI credentials (including an encoded key); rotate/revoke any original exposed credentials. Do not use a VITE_ variable for a secret.

```bash
npm run api
```

In another terminal run `npm run dev`. Vite proxies chat to the local service. Chat continues to use streaming, history, copy and clear features. If the AI service is not configured, all other portfolio pages still work. Local origin defaults to port 5173; update ALLOWED_ORIGINS for another port.

## GitHub Pages production deployment

Optional AI backend: deploy the included Cloudflare Worker first. Authenticate using `npx wrangler login`, then:

```bash
npx wrangler secret put GROQ_API_KEY
npm run api:deploy
```

Copy `.env.example` to `.env` and set `VITE_CHAT_API_URL` to your deployed HTTPS Worker URL plus `/api/chat`. This value is public, not a secret. Vite adds the endpoint origin to the Content Security Policy. The Worker permits the existing GitHub Pages origin. The default Groq model is `openai/gpt-oss-20b`. Set `GROQ_MODEL` in `.env.server` for local development or in `wrangler.toml` for the Worker. Before making the chat public, configure server-side rate limiting/bot protection and provider spend limits; CORS is not authentication and does not prevent direct calls or abuse. No live deployment or provider call was performed.

```bash
npm run build
npm run preview
npm run deploy
```

GitHub repository Settings → Pages → Deploy from a branch → `gh-pages` / `(root)`. The output directory is `dist`, not `build`. The deploy command includes `.nojekyll`. Set up the git remote if using a fresh extracted folder.

Generated pages: `/ciril-profile/`, `/about/`, `/projects/`, `/skills/`, `/resume/`, `/chat/`, `/contact/` (all under the portfolio base). `dist/404.html` supplies a fallback for unknown URLs. The sitemap uses the actual generated trailing-slash paths. Route-specific titles, descriptions and canonical URLs are included. Google verification is retained. This improves crawlability but does not guarantee indexing. Submit `https://cirilarockiaraj.github.io/ciril-profile/sitemap.xml` to Search Console.

## Tests

```bash
npm test
```

Tests cover the actual resume prompt, streaming proxy, invalid roles, missing credentials and disallowed origins, and route metadata. The migration removes Emergent/CRA-only visual-editor and rrweb session-recording scripts from production HTML. Existing EmailJS contact form and external resume PDF URL remain unchanged. Verify these integrations after deployment.

Dependency installation, full Vite build, browser and live API testing were not possible in the preparation environment because npm registry DNS/network was unavailable.
