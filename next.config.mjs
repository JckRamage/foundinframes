/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/reviews/the-mandalorian-and-grogu-2026",
        destination: "/reviews/star-wars-the-mandalorian-and-grogu-2026",
        permanent: true,
      },
    ]
  },
  images: {
    formats: ["image/webp"],
    qualities: [75],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [96, 128, 152, 256, 320, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "a.ltrbxd.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig