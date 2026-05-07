import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Bottender does dynamic requires (channel adapters, session stores) that
  // Next's bundler cannot statically analyze. Keep it as an external Node module.
  serverExternalPackages: ['bottender'],
};

export default nextConfig;
