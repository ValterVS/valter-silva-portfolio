import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Endereços de versões anteriores do site, mantidos para links e buscadores antigos.
  async redirects() {
    return [
      // /v2: versão imersiva enquanto era experimental, depois promovida à home.
      { source: "/v2", destination: "/", permanent: true },
      { source: "/en/v2", destination: "/en", permanent: true },
      // /v1: primeira versão do site, removida.
      { source: "/v1", destination: "/", permanent: true },
      { source: "/en/v1", destination: "/en", permanent: true },
    ];
  },
};

export default nextConfig;
