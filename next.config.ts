import type { NextConfig } from "next";

/**
 * Hostinger (shared / Apache) deployment target.
 *
 * The site is hosted on Hostinger with no Node server, so the build is a
 * full static export: `npm run build` produces an `out/` directory whose
 * contents are uploaded to public_html. Legacy `.html` URLs are handled by
 * the .htaccess shipped in public/ (301 to the clean URL), because static
 * exports cannot run next.config redirects.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
