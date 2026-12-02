import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    qualities: [85],
  },
  async redirects() {
    return [
      // La más específica va primero para llegar en un solo salto.
      {
        source: "/casos-de-exito/montea-arquitectura",
        destination: "/casos/renovamarin",
        permanent: true,
      },
      {
        source: "/casos-de-exito/:path*",
        destination: "/casos/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
