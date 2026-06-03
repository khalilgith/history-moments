import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "History Moments - Journey Through Time",
  description: "Explore the defining moments from the Big Bang to the present day. Discover the events, people, and forces that shaped human civilization.",
  openGraph: {
    title: "History Moments - Journey Through Time",
    description: "Explore the defining moments that shaped our world — from ancient empires to modern breakthroughs.",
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
      <body className="min-h-screen flex flex-col antialiased">
        <div className="noise-overlay" />
        <NavBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
