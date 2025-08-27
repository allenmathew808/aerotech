import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/site/Header"
import { Footer } from "@/components/site/Footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    template: "%s | Aero Tech Precision Manufacturing",
    default: "Aero Tech Precision Manufacturing - Value-Oriented CNC Machine Shop",
  },
  description: "A value-oriented CNC machine shop in Toronto with over 40 years of experience. We strive to provide quality machined parts at competitive prices.",
  keywords: ["CNC machining", "Toronto", "Haas machinery", "precision manufacturing", "competitive pricing", "40 years experience"],
  authors: [{ name: "Aero Tech Precision Manufacturing" }],
  creator: "Aero Tech Precision Manufacturing",
  publisher: "Aero Tech Precision Manufacturing",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://aerotechprecision.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aerotechprecision.com",
    title: "Aero Tech Precision Manufacturing - Value-Oriented CNC Machine Shop",
    description: "A value-oriented CNC machine shop in Toronto with over 40 years of experience. We strive to provide quality machined parts at competitive prices.",
    siteName: "Aero Tech Precision Manufacturing",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Aerotech Precision Manufacturing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aero Tech Precision Manufacturing - Value-Oriented CNC Machine Shop",
    description: "A value-oriented CNC machine shop in Toronto with over 40 years of experience. We strive to provide quality machined parts at competitive prices.",
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        <div className="relative min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
