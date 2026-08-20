import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" }
    ]
  }
};

export default withSentryConfig(nextConfig, {
  silent: true,
  org: "atta-motors",
  project: "atta-motors-assistant",
});
