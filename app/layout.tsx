import type React from "react";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import CustomCursor from "@/components/CustomCursor";
import { LenisProvider } from "@/components/LenisProvider";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Résistance Numérique | NIRD",
  description:
    "Rejoignez la résistance pour un numérique inclusif, responsable et durable. Libérez vos écoles de la dépendance aux géants du numérique.",
  generator: "v0.app",
  keywords: [
    "NIRD",
    "numérique responsable",
    "open source",
    "éducation",
    "Linux",
    "logiciels libres",
  ],
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${outfit.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('nird_theme') === 'light') {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body
        className="min-h-screen flex flex-col font-sans antialiased"
        style={{ marginBottom: 0 }}
      >
        <LenisProvider>
          <CustomCursor />
          {children}
          <Analytics />
        </LenisProvider>
      </body>
    </html>
  );
}
