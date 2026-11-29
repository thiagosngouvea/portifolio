import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thiago Gouvêa | Software Engineer & Full Stack Developer",
  description:
    "Portfólio de Thiago Gouvêa — Engenheiro de Software Full Stack construindo aplicações web e mobile desde 2021 com React, React Native, Next.js, Node.js, TypeScript, APIs, automação e integrações com IA (MCP & WebMCP).",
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
      <body className="bg-[#05070d] text-slate-100 font-sans antialiased selection:bg-cyan-400/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
