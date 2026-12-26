import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // short addresses for video descriptions, where links are typed by hand
  async redirects() {
    return [
      { source: '/yt', destination: '/?utm_source=youtube&utm_medium=video', permanent: false },
      { source: '/tt', destination: '/?utm_source=tiktok&utm_medium=video', permanent: false },
    ];
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
