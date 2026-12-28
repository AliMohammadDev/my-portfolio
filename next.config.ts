import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  output: process.env.NEXT_STATIC_EXPORT === 'true' ? 'export' : undefined,
  trailingSlash: true,
};

export default nextConfig;
