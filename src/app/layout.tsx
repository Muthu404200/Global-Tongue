import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { ScrollToTop } from "@/components/ScrollToTop";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Global Tongue | Best Spoken English Classes in Kolathur Chennai",
  description: "Join Global Tongue in Kolathur, Chennai to learn English speaking, grammar, and IELTS with expert trainers.",
  keywords: "global tongue, english learning, learn english, spoken english in kolathur, english classes in chennai, english coaching kolathur, best english institute in kolathur",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Preloader />
        <div className="flex min-h-screen flex-col relative">
          <Navbar />
          <main className="flex-1 pt-16">
            {children}
          </main>
          <Footer />
        </div>
        <ScrollToTop />
      </body>
    </html>
  );
}



