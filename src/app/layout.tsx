import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const headingFont = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "H&M Flavorish Bakery | Fresh Baked with Love – Makindye, Kampala",
  description:
    "Fresh breads, pastries, cakes & more in Nsambya, Kampala. Gluten-free & vegan options. Baking classes available. Order today!",
  keywords: [
    "bakery Kampala",
    "fresh bread Kampala",
    "cakes Makindye",
    "wedding cakes Uganda",
    "gluten-free bakery Kampala",
    "vegan bakery Uganda",
    "H&M Flavorish Bakery",
    "baking classes Kampala",
  ],
  openGraph: {
    title: "H&M Flavorish Bakery | Fresh Baked with Love",
    description:
      "Artisan bakery in Nsambya, Makindye, Kampala. Fresh breads, cakes, pastries, pies & baking classes. Gluten-free & vegan options available.",
    url: "https://haclab-bakery-hmflavorish.pages.dev",
    siteName: "H&M Flavorish Bakery",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
