import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import HeaderWithSearch from "@/components/HeaderWithSearch";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Movie Lokka",
  description: "Search popular movies with TMDB"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`bg-black text-orange-400 ${geistSans.variable} ${geistMono.variable}`}>
        <header className="fixed top-0 left-0 w-full bg-gray-950 border-b border-zinc-800 z-50">
          <div className="container py-3 flex items-center justify-between">
            {/* Client-side Search Bar */}
            <HeaderWithSearch />
          </div>
        </header>


        <main className="container py-6">{children}</main>

        <footer className="container py-10 text-sm text-zinc-400">
          Made by <span className="text-orange-500">Nimash Mendis</span>
        </footer>
      </body>
    </html>
  );
}
