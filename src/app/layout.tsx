import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thiago Gouvêa | Full Stack Developer — Moonwalk Edition",
  description:
    "Portfólio interativo de Thiago Gouvêa (Moonwalk Edition) — Engenheiro de Software Full Stack Web & Mobile (React, React Native, Next.js, Node.js, TypeScript, MCP & IA) com experiência 3D em Three.js, React Three Fiber, GSAP e Zustand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#07060b] text-slate-100 font-sans antialiased selection:bg-amber-400/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
