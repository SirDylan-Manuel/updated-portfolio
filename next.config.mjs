/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: '.next',
  images: {
    unoptimized: process.env.NODE_ENV === 'development',
  },
}

export default nextConfig
