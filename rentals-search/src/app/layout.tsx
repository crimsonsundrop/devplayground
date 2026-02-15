import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rental Search | Find Your Next Home",
  description:
    "Explore rental listings on an interactive map. Find apartments, houses, condos, and more in the Los Angeles area.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-text-primary antialiased">{children}</body>
    </html>
  );
}
