/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/unfolded', destination: '/#study', permanent: true },
      { source: '/pricing', destination: '/capabilities#pricing', permanent: true },
    ];
  },
};

export default nextConfig;
