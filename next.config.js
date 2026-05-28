/** @type {import('next').NextConfig} */
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
})

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'img.youtube.com',
      'i.ytimg.com',
      'archive.org',
      'covers.openlibrary.org',
      'upload.wikimedia.org',
      'picsum.photos',
    ],
    unoptimized: true,
  },
}

module.exports = withPWA(nextConfig)
