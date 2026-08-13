import type { Metadata, Viewport } from "next";
import "./globals.css";

const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "").replace(/\/$/, "") || "https://hh-goa-2026.vercel.app";

export const metadata: Metadata = {
  title: "HH Goa 2026 — Builder ID Generator",
  description: "Official Builder ID Card Generator for Hacker House Goa 2026. Turn your photo into your Goa Builder identity. #FrameInGoa",
  metadataBase: new URL(appUrl),
  openGraph: {
    title: "HH Goa 2026 — Builder ID Generator",
    description: "Official Builder ID Card Generator for Hacker House Goa 2026. Turn your photo into your Goa Builder identity. #FrameInGoa",
    url: appUrl,
    siteName: "Hacker House Goa 2026",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HH Goa 2026 — Builder ID Generator",
    description: "Official Builder ID Card Generator for Hacker House Goa 2026. #FrameInGoa",
  },
};

export const viewport: Viewport = {
  themeColor: "#072D1C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
