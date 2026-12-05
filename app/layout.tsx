import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

// Metadata copy is Bahasa Indonesia, the default site language. Per-locale
// metadata arrives with the bilingual routing in Phase 1.
//
// `siteName` is the bare brand, used for openGraph.siteName and the title
// template suffix. `siteTitle` is the fuller descriptive title shown as the
// default <title> and in social previews.
const siteName = "Gudang Kimia";
const siteTitle = "Gudang Kimia — Supplier Bahan Kimia dan Material Industri";
const siteDescription =
  "Penyedia bahan kimia dan material industri untuk perusahaan, tim pengadaan, dan operasional industri di seluruh Pulau Jawa.";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  openGraph: {
    type: "website",
    siteName,
    title: siteTitle,
    description: siteDescription,
    // `url` is relative to metadataBase, which resolves to VERCEL_URL in
    // deployment and localhost otherwise. No production domain is assumed.
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
