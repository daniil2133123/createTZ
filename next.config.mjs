/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Это прикажет Next.js собирать проект даже при наличии ошибок типов
    ignoreBuildErrors: true,
  },
};

export default nextConfig;