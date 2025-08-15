/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
  },
  // Next.js 12 optimizations
  swcMinify: true,
  compress: true,
};

export default nextConfig;
