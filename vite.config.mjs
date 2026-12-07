import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const endpoint = env.VITE_CHAT_API_URL;
  let origin = '';
  if (endpoint) {
    const url = URL.canParse(endpoint) ? new URL(endpoint) : null;
    if (
      !url || url.protocol !== 'https:' || url.pathname !== '/api/chat' ||
      url.username || url.password || url.search || url.hash ||
      url.hostname === 'groq.com' || url.hostname.endsWith('.groq.com')
    ) {
      throw new Error('VITE_CHAT_API_URL must be your deployed chat backend URL ending in /api/chat.');
    }
    origin = url.origin;
  }
  return {
    base: '/ciril-profile/',
    plugins: [react(), {name:'chat-csp', transformIndexHtml: {order:'pre', handler: html => html.replace('%VITE_CHAT_CSP_ORIGIN%', origin)}}],
    resolve: {alias: {'@': fileURLToPath(new URL('./src', import.meta.url))}},
    server: {proxy: {'/ciril-profile/api/chat': {target:'http://127.0.0.1:8787', rewrite:path=>path.replace(/^\/ciril-profile/, '')}}},
  };
});
