import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hooklit — Webhook visibility, retries, and local tunnel in one tool",
  description:
    "Your webhooks are breaking. You just don't see it. Hooklit gives you visibility, retries, and a persistent dev tunnel — all in one place.",
  keywords: ["webhooks", "local tunnel", "webhook retry", "webhook debugging"],
  metadataBase: new URL("https://hooklit.com"),
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Hooklit — Webhook visibility, retries, and local tunnel",
    description: "Your webhooks are breaking. You just don't see it.",
    url: "https://hooklit.com",
    siteName: "Hooklit",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hooklit - Webhook visibility and retries",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hooklit",
    description: "Your webhooks are breaking. You just don't see it.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
