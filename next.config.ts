import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Bottender and sharp do dynamic requires that Next's bundler cannot statically
  // analyze. Keep them as external Node modules so Vercel runs them natively.
  serverExternalPackages: ['bottender', 'sharp'],
};

export default nextConfig;
