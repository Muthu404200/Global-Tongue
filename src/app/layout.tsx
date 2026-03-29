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
  authors: [{ name: "Global Tongue" }],
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    title: "Global Tongue | Best Spoken English Classes in Kolathur Chennai",
    description: "Join Global Tongue in Kolathur, Chennai to learn English speaking, grammar, and IELTS with expert trainers.",
    url: "https://globaltongue.in",
    siteName: "Global Tongue",
    images: [
      {
        url: "https://globaltongue.in/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Global Tongue - Spoken English Classes",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Tongue | Best Spoken English Classes",
    description: "Learn English speaking, grammar, and IELTS in Kolathur, Chennai.",
    images: ["https://globaltongue.in/assets/og-image.jpg"],
  },
    icons: {
    icon: "/favicon.ico",
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Global Tongue",
              "url": "https://globaltongue.in",
              "logo": "https://globaltongue.in/assets/logo.png",
              "description": "Best Spoken English Classes in Kolathur, Chennai.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123, Learning Street",
                "addressLocality": "Kolathur, Chennai",
                "addressRegion": "Tamil Nadu",
                "postalCode": "600099",
                "addressCountry": "IN"
              },
              "telephone": "+91-7010636360",
              "email": "globaltongue.english@gmail.com",
            }),
          }}
        />
      </body>
    </html>
  );
}



