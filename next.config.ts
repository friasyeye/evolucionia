import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    qualities: [85],
  },
  async redirects() {
    return [
      {
        source: "/casos-de-exito/montea-arquitectura",
        destination: "/casos-de-exito/renovamarin",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
