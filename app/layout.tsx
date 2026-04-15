import "./globals.css"
import type React from "react"
import Script from "next/script"
import { BookmarksProvider } from "../hooks/useBookmarks"
import { Metadata } from "next"
import { Inter } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Dark Mode Websites - Inspiring Dark Mode Designs and Dark Theme Websites",
  description: "Discover the ultimate gallery of dark mode designs and dark theme websites. Handpicked examples of modern, creative and dark mode UI inspiration",
  keywords: [
    "dark mode",
    "dark mode ui",
    "dark mode design",
    "dark mode websites",
    "dark theme website",
    "dark websites",
    "black websites"
  ],
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Dark Mode Websites - Inspiring Dark Mode Designs and Dark Theme Websites",
    description: "Discover the ultimate gallery of dark mode designs and dark theme websites. Handpicked examples of modern, creative and dark mode UI inspiration",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dark Mode Websites - Inspiring Dark Mode Designs and Dark Theme Websites",
    description: "Discover the ultimate gallery of dark mode designs and dark theme websites. Handpicked examples of modern, creative and dark mode UI inspiration",
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <Script src="https://scripts.simpleanalyticscdn.com/latest.js" />
      </head>
      <body className={inter.variable}>
        <BookmarksProvider>
          {children}
        </BookmarksProvider>
      </body>
    </html>
  )
}
