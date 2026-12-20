import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',

  // Configure page extensions
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],

  // Optimize for modern browsers to reduce polyfills
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
    // Enable more aggressive optimization
    reactRemoveProperties: process.env.NODE_ENV === 'production',
  },

  // Enable experimental features for better optimization and tree shaking
  experimental: {
    optimizePackageImports: ['react', 'react-dom'],
    // Enable CSS optimization
    optimizeCss: true,
  },

  // Turbopack configuration for modern output
  turbopack: {
    // Resolve extensions for better tree shaking
    resolveExtensions: ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'],
  },

  // Production optimizations
  productionBrowserSourceMaps: false,

  // Transpile only necessary packages and use modern JavaScript
  transpilePackages: [],

  // Optimize images
  images: {
    unoptimized: true, // Required for static export
  },
};

export default nextConfig;
