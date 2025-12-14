import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Valken - Evolution Carbon | Transiciones más rápidas en triatlón",
  description:
    "Sistema de fibra de carbono para pedales que elimina el cambio de zapatillas en transiciones de triatlón. Tecnología premium para atletas que buscan cada segundo.",
  keywords: [
    "triatlón",
    "fibra de carbono",
    "transiciones triatlón",
    "pedales triatlón",
    "equipamiento triatlón",
    "Valken",
    "rendimiento deportivo",
    "ahorro tiempo transiciones",
  ],
  authors: [{ name: "Valken" }],
  creator: "Valken",
  publisher: "Valken",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://valken.com",
    title: "Valken - Evolution Carbon | Transiciones más rápidas en triatlón",
    description:
      "Sistema de fibra de carbono para pedales que elimina el cambio de zapatillas en transiciones de triatlón. Tecnología premium para atletas que buscan cada segundo.",
    siteName: "Valken",
    images: [
      {
        url: "/images/screenshot-20251214-113530-photos.jpg",
        width: 1200,
        height: 630,
        alt: "Valken Evolution Carbon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Valken - Evolution Carbon | Transiciones más rápidas en triatlón",
    description:
      "Sistema de fibra de carbono para pedales que elimina el cambio de zapatillas en transiciones de triatlón.",
    images: ["/images/screenshot-20251214-113530-photos.jpg"],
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
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`font-sans antialiased`}>
        <ThemeProvider>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
