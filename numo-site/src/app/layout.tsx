import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import { Analytics } from "@vercel/analytics/next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import "./globals.css";

/** The page runs edge to edge on notched phones (the `shell` gutter clears the
 *  notch). The browser's bar takes the colour at the top of the page: Paper
 *  here, the hero's ink on the home page (its own `viewport`), and the nav keeps
 *  it in step as the bar turns from one to the other (Navigation.tsx).
 *
 *  The site is light only. `only light` keeps a browser's forced dark mode
 *  (Chrome's darken-websites setting, Samsung Internet's dark mode) from
 *  inverting the ink and mint. */
export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "only light",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Numo - Bitcoin payments as easy as Apple Pay",
  description:
    "Accept Bitcoin with a tap. Numo turns an NFC Android phone into a point of sale that feels as natural as Apple Pay — no extra hardware, no platform fees.",
  keywords: [
    "bitcoin",
    "payments",
    "point of sale",
    "android",
    "NFC",
    "tap to pay",
    "cashu",
    "ecash",
    "lightning",
    "merchant",
  ],
  // `src/app/favicon.ico` is served at /favicon.ico and listed first on its
  // own; it is the same mint N as the files in public/favicon.
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/favicon/apple-touch-icon.png",
  },
  openGraph: {
    title: "Numo - Bitcoin payments as easy as Apple Pay",
    description:
      "Accept Bitcoin with a tap. Numo turns an NFC Android phone into a point of sale that feels as natural as Apple Pay.",
    type: "website",
    siteName: "Numo",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Numo - Bitcoin payments as easy as Apple Pay",
    description:
      "Accept Bitcoin with a tap. Numo turns an NFC Android phone into a point of sale that feels as natural as Apple Pay.",
    images: [SHARE_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Both faces are declared by hand in globals.css (Fonts), so their files are
  // preloaded here, on every page. Red Hat Text's latin-ext file loads only for
  // a page with a character in its range.
  for (const file of ["gc-protage-medium-v1", "gc-protage-semibold-v1", "red-hat-text-latin-v1"]) {
    preload(`/fonts/${file}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "" });
  }

  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <link rel="manifest" href="/favicon/site.webmanifest" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
