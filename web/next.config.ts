import type { NextConfig } from 'next';

// Static export: `npm run build` writes plain HTML/CSS/JS to out/, hostable on
// Cloudflare Pages, Netlify, GitHub Pages or any static server (no Vercel needed).
// GSAP timelines run once per mount; strict mode's double-mount would replay the intro.
const config: NextConfig = { output: 'export', reactStrictMode: false };
export default config;
