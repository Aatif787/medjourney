/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    const backendUrl =
      process.env.VITE_BACKEND_URL ||
      process.env.BACKEND_URL ||
      "http://localhost:5000";
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
      {
        source: "/sitemap.xml",
        destination: `${backendUrl}/sitemap.xml`,
      },
    ];
  },
};

export default nextConfig;
