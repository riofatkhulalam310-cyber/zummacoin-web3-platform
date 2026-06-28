import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProviders } from "@/providers/AppProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "ZummaCoin | The Future of Decentralized Finance",
    template: "%s | ZummaCoin",
  },
  description:
    "ZummaCoin is a next-generation cryptocurrency powering the future of DeFi with staking, governance, NFTs, and a thriving ecosystem on BNB Smart Chain.",
  keywords: [
    "ZummaCoin",
    "ZUMMA",
    "cryptocurrency",
    "DeFi",
    "BNB Chain",
    "staking",
    "NFT",
    "Web3",
    "blockchain",
    "crypto",
    "decentralized finance",
    "governance",
    "DAO",
  ],
  authors: [{ name: "ZummaCoin Team" }],
  creator: "ZummaCoin",
  publisher: "ZummaCoin",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zummacoin.io",
    siteName: "ZummaCoin",
    title: "ZummaCoin | The Future of Decentralized Finance",
    description:
      "Next-generation cryptocurrency powering the future of DeFi with staking, governance, NFTs, and a thriving ecosystem.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ZummaCoin - The Future of DeFi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZummaCoin | The Future of Decentralized Finance",
    description:
      "Next-generation cryptocurrency powering the future of DeFi.",
    creator: "@zummacoin",
    images: ["/og-image.png"],
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-zumma-black text-zumma-text antialiased">
        <AppProviders>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
