<img src="preview.png"></a>

# Dark Themed Websites

A gallery of **37+ dark themed websites** for modern web design inspiration. Built with Next.js 15, React 19 and Tailwind CSS.

## Features

- **Grid & List View** — Switch between a hover-interactive 3×3 grid layout and a scrollable list view
- **Search** — Instantly search through all websites with a modal search
- **Bookmarks / Favorites** — Save your favorite websites to a favorites page
- **Blog** — Markdown-powered blog with post pages and SEO metadata
- **Free Icons** — Downloadable dark mode SVG icons
- **Responsive** — Fully responsive with a mobile-first bottom sheet menu
- **SEO** — Mmetadata, Open Graph tags, sitemap.xml and robots.txt

## Tech Stack

- [Next.js 15](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide React](https://lucide.dev/)
- [Simple Analytics](https://www.simpleanalytics.com/)

## Project Structure

```
app/
├── page.tsx              # Home
├── blog/
│   ├── page.tsx          # Blog listing
│   ├── [slug]/page.tsx   # Blog article
│   └── post.ts           # Blog post data
├── favorites/page.tsx    # Bookmarked websites
├── icons/page.tsx        # Free dark mode icons
├── not-found.tsx         # Custom 404
├── sitemap.ts            # Sitemap
└── robots.ts             # Robots.txt

components/
├── DynamicFrameLayout.tsx  # Interactive 3×3 grid with hover effects
├── ListView.tsx            # Scrollable list with animations
├── FilterGrid.tsx          # Grid/List view toggle
├── SearchModal.tsx         # Search modal
├── BookmarkButton.tsx      # Bookmark toggle button
├── ViewModal.tsx           # Website preview modal
├── FrameComponent.tsx      # Grid tile
├── FrameDesktopView.tsx    # Desktop frame view
├── FrameMobileView.tsx     # Mobile frame view
├── AboutModal.tsx          # About modal

data/
└── data.ts               # Dark mode website links

hooks/
└── useBookmarks.tsx      # Bookmark context
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## License

MIT