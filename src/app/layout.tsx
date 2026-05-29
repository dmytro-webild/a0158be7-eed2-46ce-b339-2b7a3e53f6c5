import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'Delightful Bites & Bytes | Premium Snacks & Tech',
  description: 'Discover a curated selection of gourmet chips, artisanal biscuits, creative stickers, and high-performance laptops. Elevate your lifestyle with quality products.',
  keywords: ["chips, biscuits, stickers, laptops, gourmet snacks, premium tech, e-commerce, online store, quality products"],
  openGraph: {
    "title": "Delightful Bites & Bytes | Premium Snacks & Tech",
    "description": "Discover a curated selection of gourmet chips, artisanal biscuits, creative stickers, and high-performance laptops. Elevate your lifestyle with quality products.",
    "url": "https://www.delightfulbitesbytes.com",
    "siteName": "Delightful Bites & Bytes",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/view-modern-hot-air-fryer-with-cooked-food_23-2151737090.jpg",
        "alt": "Assortment of premium chips, biscuits, stickers, and laptops"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Delightful Bites & Bytes | Premium Snacks & Tech",
    "description": "Discover a curated selection of gourmet chips, artisanal biscuits, creative stickers, and high-performance laptops. Elevate your lifestyle with quality products.",
    "images": [
      "http://img.b2bpic.net/free-photo/view-modern-hot-air-fryer-with-cooked-food_23-2151737090.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
