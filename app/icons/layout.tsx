import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Dark Mode Icons",
  description: "Free dark mode icons and templates for web design inspiration.",
  keywords: [
    "dark mode icons",
    "dark mode icon design",
    "dark mode icon collection",
    "dark mode icon set",
    "free dark mode icons",
    "free dark mode icon collection",
  ],
}

export default function FavoritesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}