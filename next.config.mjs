/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/unfolded', destination: '/#study', permanent: true }];
  },
};

export default nextConfig;
