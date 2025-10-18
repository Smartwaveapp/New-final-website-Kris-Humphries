import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Humphries Foundation",
  description:
    "Advancing bold community programs across health, education, and opportunity through data-driven philanthropy.",
  metadataBase: new URL("https://humphriesfoundation.org"),
  openGraph: {
    title: "Humphries Foundation",
    description:
      "Advancing bold community programs across health, education, and opportunity through data-driven philanthropy.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} app-shell`}>
        {children}
      </body>
    </html>
  );
}
