import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  async rewrites() {
    return [
      {
        source: "/invitations/rawa/rawa-yahya.ics",
        destination: "/api/calendar",
      },
    ];
  },
};

export default nextConfig;
