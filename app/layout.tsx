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

const title = "GTM Motion Operating System";
const description =
  "A practitioner map for turning growth motion into channels, workflows, data, automation and measurable handoffs.";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const basePath = process.env.GITHUB_REPOSITORY
  ? `/${process.env.GITHUB_REPOSITORY.split("/")[1]}`
  : "";
const socialImage = `${siteUrl}${basePath}/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: title,
  keywords: [
    "GTM engineering",
    "go-to-market",
    "product-led growth",
    "sales-led growth",
    "marketing-led growth",
    "GTM systems",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    url: `${siteUrl}${basePath}/`,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "GTM Motion Operating System flowchart",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
