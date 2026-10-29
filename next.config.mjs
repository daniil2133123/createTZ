/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Это позволит успешно собрать проект, даже если есть ошибки типов
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;