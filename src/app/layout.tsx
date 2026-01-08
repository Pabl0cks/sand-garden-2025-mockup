import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sand Garden 2025 Year in Review",
  description:
    "A year of building, teaching, and growing the Ethereum developer ecosystem. Explore Sand Garden's 2025 achievements.",
  keywords: [
    "Sand Garden",
    "BuidlGuidl",
    "Ethereum",
    "Web3",
    "Developer",
    "Scaffold-ETH",
    "Speedrun Ethereum",
  ],
  openGraph: {
    title: "Sand Garden 2025 Year in Review",
    description:
      "A year of building, teaching, and growing the Ethereum developer ecosystem.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sand Garden 2025 Year in Review",
    description:
      "A year of building, teaching, and growing the Ethereum developer ecosystem.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
