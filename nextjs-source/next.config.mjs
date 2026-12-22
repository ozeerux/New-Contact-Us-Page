import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
const root = dirname(fileURLToPath(import.meta.url));

const isExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined; // e.g. /New-Contact-Us-Page for GitHub Pages

/** @type {import('next').NextConfig} */
const nextConfig = isExport
  ? { outputFileTracingRoot: root, output: "export", trailingSlash: true, images: { unoptimized: true }, basePath }
  : {
      outputFileTracingRoot: root,
    };

export default nextConfig;
