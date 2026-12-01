
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: '/cybersocheton',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
