/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "208.109.37.255",
        port: "4000",
        pathname: "/api/media/file/**",
      },
      {
        protocol: "https",
        hostname: "cms.peptidescore.com",
        pathname: "/api/media/file/**",
      },
    ],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy:
      "default-src 'self'; img-src * data:; media-src *; script-src 'self' 'unsafe-inline' 'unsafe-eval'; connect-src *; style-src 'self' 'unsafe-inline';",
  },
  experimental: {
    optimizeCss: false,
  },
  async redirects() {
    return [
      {
        source: "/",
        has: [
          {
            type: "host",
            value: "www.peptidescore.com",
          },
        ],
        destination: "https://peptidescore.com",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
