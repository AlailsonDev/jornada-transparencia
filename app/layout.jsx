// Fontes locais (app/fonts/) e estilos da interface
import "./fonts.css";
import "./style.css";

// Prefixo do endereço quando o jogo é publicado numa subpasta (GitHub Pages).
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata = {
  title: "A Jornada da Transparência",
  // celular/tablet: "Adicionar à tela inicial" abre o jogo em tela cheia
  manifest: `${BASE}/manifest.webmanifest`,
  icons: {
    icon: `${BASE}/assets/icones/icone-192.png`,
    apple: `${BASE}/assets/icones/apple-touch-icon.png`,
  },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Jornada" },
  other: { "mobile-web-app-capable": "yes" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  userScalable: false,
  themeColor: "#0F2242",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
