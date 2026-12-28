import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/business";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoBengali = Noto_Serif_Bengali({
  subsets: ["bengali"],
  variable: "--font-noto-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jatra Path | Unit of Soumojit Tour & Travel — Domestic & International Tours",
  description:
    "Discover the World with Jatra Path (Unit of Soumojit Tour & Travel), Santragachi, Howrah, West Bengal. Customized tours, Sangyal Home Stay in Dirang (Arunachal Pradesh), hotel booking, car rentals, flights, trains, and cruise bookings.",
  keywords: [
    "Jatra Path",
    "Soumojit Tour & Travel",
    "Howrah travel agency",
    "Santragachi tour operator",
    "Sangyal Home Stay Dirang",
    "Arunachal Pradesh tour package",
    "Meghalaya Sikkim Kashmir Kerala tours",
    "car rentals West Bengal",
    "flight train cruise booking",
  ],
  openGraph: {
    title: "Jatra Path | Unit of Soumojit Tour & Travel",
    description:
      "Your Journey, Our Passion. Customized domestic & international tours, car rentals, hotel bookings, flights, trains, cruises, and Sangyal Home Stay in Dirang, Arunachal Pradesh.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/hero-himalayas.jpg", width: 1280, height: 720, alt: "Jatra Path Travel" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: `${BUSINESS.name} – ${BUSINESS.subtitle}`,
    email: BUSINESS.email,
    telephone: BUSINESS.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: "18, S. N. N. Ganguly Road, PO – Santragachi, PS – Chatterjeehat",
      addressLocality: "Howrah",
      addressRegion: "West Bengal",
      postalCode: "711104",
      addressCountry: "IN",
    },
    areaServed: ["India", "International"],
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${notoBengali.variable}`}
    >
      <body className="min-h-screen bg-white text-slate-900 selection:bg-emerald-100 selection:text-emerald-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
