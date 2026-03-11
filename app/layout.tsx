import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IVNAAS – Intelligent Virtual Network for Advanced Academic Systems",
  description: "A global AI-powered education platform connecting students, teachers, parents, institutions, and industry partners through cutting-edge technology.",
  keywords: "AI education, online learning, EdTech, virtual classroom, AI tutor",
  openGraph: {
    title: "IVNAAS – AI-Powered Global Education Platform",
    description: "Transforming education with intelligent AI systems for every learner worldwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Inter', system-ui, sans-serif" }} className="antialiased">
        {children}
      </body>
    </html>
  );
}
