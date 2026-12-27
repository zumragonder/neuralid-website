import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The project web page moved. Old report links must keep working.
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://neuralid-website.vercel.app/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
