import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Favorites - Your Personal Collection of Dark UI Design Inspiration",
  description: "Browse your bookmarked collection of dark mode websites and dark themed designs for web design inspiration.",
  keywords: [
    "bookmarked dark websites",
    "bookmarked dark mode websites",
    "bookmarked black websites",
    "dark mode bookmarks",
    "saved dark mode websites",
    "saved dark websites",
    "saved black websites",
  ],
}

export default function FavoritesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}