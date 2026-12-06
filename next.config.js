// GitHub Pages serves the site under /chopper, Netlify serves it at the root.
// Netlify sets NETLIFY=true in its builds.
const basePath = process.env.NETLIFY ? '' : '/chopper'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath,
}

module.exports = nextConfig
