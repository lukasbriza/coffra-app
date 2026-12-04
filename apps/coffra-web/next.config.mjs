/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Workspace packages of the design, built to dist/ and transpiled again by Next.
  transpilePackages: [
    '@lukasbriza/coffra-components',
    '@lukasbriza/coffra-logic',
    '@lukasbriza/coffra-styles',
    '@lukasbriza/coffra-theme',
    '@lukasbriza/coffra-tokens',
  ],
}

export default nextConfig
