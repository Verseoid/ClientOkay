import type { NextConfig } from 'next';

// GSAP timelines run once per mount; strict mode's double-mount would replay the intro.
const config: NextConfig = { reactStrictMode: false };
export default config;
