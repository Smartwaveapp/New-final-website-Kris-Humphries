import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.example-foundation.org"),
  title: {
    default: "Radiant Futures Foundation",
    template: "%s | Radiant Futures Foundation"
  },
  description: "Radiant Futures Foundation powers opportunity and well-being through community investment.",
  openGraph: {
    title: "Radiant Futures Foundation",
    description: "Join us in building opportunity and well-being through community investment.",
    url: "https://www.example-foundation.org",
    siteName: "Radiant Futures Foundation",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Radiant Futures Foundation",
    description: "Join us in building opportunity and well-being through community investment."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
