import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://midnight-color.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Surprise Handmade — Digital Wedding Invitation (Live Demo)",
  description:
    "Explore a live demo of an interactive digital wedding invitation by Surprise Handmade.",
  openGraph: {
    title: "Surprise Handmade — Digital Wedding Invitation (Live Demo)",
    description:
      "Explore a live demo of an interactive digital wedding invitation by Surprise Handmade.",
    url: SITE_URL,
    siteName: "Surprise Handmade",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 960,
        height: 951,
        alt: "Surprise Handmade Invitation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Surprise Handmade — Digital Wedding Invitation (Live Demo)",
    description:
      "Explore a live demo of an interactive digital wedding invitation by Surprise Handmade.",
    images: ["/opengraph-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#C0CAD8]/30 selection:text-[#FFFDF7]">
        {children}
      </body>
    </html>
  );
}
