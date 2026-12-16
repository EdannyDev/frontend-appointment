/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  rewrites: async () => [
    {
      source: "/api/v2/:path*",
      destination: `${process.env.API_PROXY_TARGET || "http://localhost:5000"}/api/v2/:path*`,
    },
  ],
  redirects: async () => {
    return [
      {
        source: '/',
        destination: '/login',
        permanent: true,
      },
    ];
  }
};

export default nextConfig;