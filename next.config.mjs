import { fileURLToPath } from 'node:url'

// Stray package-lock.json files in parent directories (outside this
// project) make Turbopack infer the wrong workspace root. Pin it
// explicitly instead of touching anything outside this folder.
const projectRoot = fileURLToPath(new URL('.', import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: projectRoot,
  },
}

export default nextConfig
