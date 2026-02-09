import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Header from "@/components/shared/header";
import Footer from "@/components/shared/Footer";
import ScrollToTop from "@/components/shared/ScrollToTop";
import StructuredData from "@/components/shared/StructuredData";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "بالم هيلز للتعمير | مجتمعات متكاملة ومستدامة في مصر",
  description:
    "شركة بالم هيلز للتعمير هي الرائدة في مجال التطوير العقاري في مصر، متخصصة في بناء مجتمعات سكنية وتجارية ومنتجعات سياحية متكاملة منذ عام 1997. اكتشف عالم من الرفاهية.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/favicon.png",
    },
  },
  keywords: [
    "بالم هيلز",
    "بالم هيلز للتعمير",
    "شركة بالم هيلز",
    "بالم هيلز للتطوير العقاري",
    "عقارات مصر",
    "مجتمعات متكاملة",
    "باديا بالم هيلز",
    "بالم هيلز أكتوبر",
    "بالم هيلز القاهرة الجديدة",
    "هاسيندا باي",
    "هاسيندا وايت",
    "مطور عقاري مصر",
    "مشروعات بالم هيلز",
    "كمبوند بالم هيلز",
    "Palm Hills",
    "Palm Hills Developments",
    "Egyptian real estate",
    "Badya Palm Hills",
    "Hacienda Bay",
  ],
  authors: [{ name: "Palm Hills Developments" }],
  creator: "Palm Hills Developments",
  publisher: "Palm Hills Developments",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL,
  },
  openGraph: {
    title: "بالم هيلز للتعمير | مجتمعات متكاملة ومستدامة في مصر",
    description:
      "شركة بالم هيلز للتعمير هي الرائدة في مجال التطوير العقاري في مصر، متخصصة في بناء مجتمعات سكنية وتجارية ومنتجعات سياحية متكاملة منذ عام 1997.",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "Palm Hills Developments",
    locale: "ar_AR",
    type: "website",
    images: [
      {
        url: "/assets/images/heros/hero.jpg",
        width: 1200,
        height: 630,
        alt: "بالم هيلز للتعمير - مجتمعات متكاملة",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "بالم هيلز للتعمير | مجتمعات متكاملة ومستدامة في مصر",
    description:
      "شركة بالم هيلز للتعمير هي الرائدة في مجال التطوير العقاري في مصر، متخصصة في بناء مجتمعات سكنية وتجارية ومنتجعات سياحية متكاملة منذ عام 1997.",
    images: ["/assets/images/heros/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{`
            /* Ensure all content is visible when JavaScript is disabled */
            * {
              opacity: 1 !important;
              transform: none !important;
            }
          `}</style>
        </noscript>
      </head>
      <body className={`${montserrat.variable} antialiased font-sans`}>
        <StructuredData />
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
