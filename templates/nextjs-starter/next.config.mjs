/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Emits pricing/index.html, which any static host can serve.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
