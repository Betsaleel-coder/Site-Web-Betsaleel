import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google';
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Betsaleel | Automatisez votre croissance",
  description: "Cabinet premium de transformation digitale et d'ingénierie en Intelligence Artificielle.",
  metadataBase: new URL('https://betsaleel.ai'), // À adapter selon le domaine final
  openGraph: {
    title: "Betsaleel | Expertise IA & Automatisation B2B",
    description: "Accélérez votre ROI avec nos solutions d'ingénierie IA sur mesure.",
    url: 'https://betsaleel.ai',
    siteName: 'Betsaleel',
    images: [
      {
        url: '/og-image.png', // Image premium à fournir par les collaborateurs
        width: 1200,
        height: 630,
        alt: 'Betsaleel - Excellence en IA',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Betsaleel | Expertise IA",
    description: "Transformation digitale premium.",
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`dark scroll-smooth ${plusJakartaSans.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${inter.className} antialiased selection:bg-primary selection:text-white bg-[#0B0F19] text-[#dfe2f1] overflow-x-hidden transition-colors duration-300`} suppressHydrationWarning>
        {children}
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX"} />
      </body>
    </html>
  );
}
