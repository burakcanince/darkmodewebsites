"use client"

import { Bookmark } from "lucide-react"
import { useBookmarks } from "../hooks/useBookmarks"

interface BookmarkButtonProps {
  frameId: number
  className?: string
  size?: number
}

export default function BookmarkButton({ frameId, className = "", size = 20 }: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const bookmarked = isBookmarked(frameId)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleBookmark(frameId)

    const button = e.currentTarget
    button.classList.add('scale-125')
    setTimeout(() => {
      button.classList.remove('scale-125')
    }, 200)
  }

  return (
    <button
      onClick={handleClick}
      className={`p-2 rounded-full backdrop-blur-sm transition-all duration-200 bg-[#3d3d3d] text-white transition-all duration-200 ease-in-out ${className}`}
    >
      <Bookmark size={size} className={`transition-all duration-200 ${bookmarked ? 'fill-white' : 'hover:scale-110' }`} />
    </button>
  )
}