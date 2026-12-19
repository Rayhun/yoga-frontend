/** @type {import('next').NextConfig} */
const nextConfig = {
  // The customer sidebar API uses these paths as route identifiers; the web app keeps the
  // learner programs UI on a single tabbed page, so land the old/short links on the right tab.
  async redirects() {
    return [
      {
        source: '/programs/my',
        destination: '/portal/customer/lms/program?active_tab=my-programs',
        permanent: false,
      },
      {
        source: '/programs/library',
        destination: '/portal/customer/lms/program?active_tab=library',
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: '13.52.109.62',
      },
      {
        protocol: 'https',
        hostname: 'fastly.picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'drive.google.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'nurishdoc.s3.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'nurishdoc.s3.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'nurishdoc.s3.us-west-1.amazonaws.com',
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

module.exports = nextConfig;
