import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Os testes de ponta a ponta usam um diretório próprio (E2E_DIST_DIR, em playwright.config.ts):
  // um `npm run build` em paralelo reescreveria o .next do servidor de testes e causaria erros 500.
  // Sem a variável (Vercel, build e start manuais), continua o padrão .next.
  distDir: process.env.E2E_DIST_DIR || ".next",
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
