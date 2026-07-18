import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MTE | Mdzili's Trading Enterprise — Industrial Engineering Excellence",
  description:
    "Mdzili's Trading Enterprise (MTE) is a 100% black-owned BBBEE Level 1 company delivering mechanical maintenance, electrical engineering, plant equipment support, and industrial spares supply across South Africa.",
  keywords: [
    "mechanical maintenance South Africa",
    "electrical maintenance services",
    "plant maintenance company",
    "industrial engineering solutions",
    "BBBEE engineering company",
    "engineering spares supplier",
    "industrial maintenance contractor",
    "MTE",
    "Mdzili Trading",
  ],
  authors: [{ name: "Mdzili's Trading Enterprise" }],
  icons: { icon: "/favicon.png" },
  openGraph: {
    title: "MTE | Mdzili's Trading Enterprise",
    description:
      "Industrial Engineering Excellence — Mechanical, Electrical & Plant Maintenance Solutions",
    url: "https://mdzilitrading.co.za",
    siteName: "Mdzili's Trading Enterprise",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MTE | Mdzili's Trading Enterprise",
    description:
      "Industrial Engineering Excellence — Mechanical, Electrical & Plant Maintenance Solutions",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Inter:wght@300;400;500;600;700;800;900&family=Montserrat:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-inter antialiased bg-white text-mte-charcoal">
        {children}
      </body>
    </html>
  );
}
