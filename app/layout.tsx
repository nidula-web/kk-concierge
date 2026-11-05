import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Kahanda Kanda | Luxury Boutique Tea Estate & Guest Portal",
  description: "Digital masterplan, guest concierge, and south coast excursions for Kahanda Kanda, Galle, Sri Lanka.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable} h-full antialiased dark`}>
      <body className="min-h-full h-full bg-[#1A231C] text-[#F3F4F1] font-sans overflow-hidden select-none">
        {children}
      </body>
    </html>
  );
}
