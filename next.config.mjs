/** @type {import('next').NextConfig} */

// Para publicar numa subpasta (ex.: GitHub Pages em /jornada-transparencia),
// defina NEXT_PUBLIC_BASE_PATH=/jornada-transparencia antes do build.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  // Gera um site estático em out/ (sem servidor), como o jogo original.
  output: "export",
  basePath,
  // O endereço termina em "/", para os caminhos relativos do jogo
  // (assets/..., js/...) funcionarem também dentro de uma subpasta.
  trailingSlash: true,
  images: { unoptimized: true },
  // Sem o botão "N" do Next no canto da tela (ele cobre a ajuda do jogo).
  devIndicators: false,
  // Não gerar AGENTS.md automaticamente no "npm run dev".
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
