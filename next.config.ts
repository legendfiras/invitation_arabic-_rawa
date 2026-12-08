import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  // The imported Vercel project publishes `public/` as a static site and does
  // not run the Next server. Export the invitation into that folder.
  output: "export",
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_SITE_URL: "https://invitationarabic-rawa.vercel.app",
  },
};

export default nextConfig;
