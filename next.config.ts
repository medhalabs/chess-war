import type { NextConfig } from 'next';

// Static export: the finished game is plain files in /out, so it can be hosted
// for free almost anywhere and uploaded to game portals.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default config;
