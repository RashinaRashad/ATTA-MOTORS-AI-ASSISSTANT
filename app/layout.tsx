import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title: "ATTA Motors — Find Your Perfect Car",
  description:
    "Chat with ATTA Motors AI assistant to browse our used car inventory, get pricing, and find your perfect vehicle. Quality used cars in Pakistan.",
  keywords: ["used cars Pakistan", "ATTA Motors", "car dealership", "buy car", "Toyota", "Honda", "Hyundai"],
  openGraph: {
    title: "ATTA Motors — Find Your Perfect Car",
    description: "Chat with our AI assistant to browse used car inventory and find your perfect vehicle.",
    type: "website",
    siteName: "ATTA Motors",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
