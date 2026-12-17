import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The pitch deck is a static page in public/pitch. Send /pitch to it.
  async redirects() {
    return [{ source: "/pitch", destination: "/pitch/index.html", permanent: false }];
  },
};

export default nextConfig;
