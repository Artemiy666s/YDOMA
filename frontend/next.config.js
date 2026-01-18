/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
    unoptimized: false,
    // Разрешаем загрузку изображений из public папки
    remotePatterns: [],
  },
}

module.exports = nextConfig
