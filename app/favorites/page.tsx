"use client"

import { useState, useMemo } from "react"
import { Trash, BookOpen, House, Send } from "lucide-react"
import { initialFrames, secondFrames, thirdFrames, fourthFrames } from "../../data/data"
import { useBookmarks } from '../../hooks/useBookmarks'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import ListView from "../../components/ListView"
import Image from "next/image"
import Link from "next/link"
import AboutModal from "../../components/AboutModal"

export default function FavoritesPage() {
  const { clearAllBookmarks, bookmarks, isInitialized } = useBookmarks()
  const allFrames = useMemo(() => [...initialFrames, ...secondFrames, ...thirdFrames, ...fourthFrames], [])
  const bookmarkedFrames = useMemo(() => isInitialized ? allFrames.filter(frame => bookmarks.includes(frame.id)) : [], [isInitialized, allFrames, bookmarks])
  const loading = !isInitialized
  const [isAboutOpen, setIsAboutOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#141414] p-4 md:p-8">
      <header className="w-full max-w-[95rem] mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Dark Mode Websites Logo"
                width={32}
                height={32}
                className="w-8 h-8"
              />
            </Link>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href="/blog"
                    className="p-2 bg-[#2a2a2a] rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all"
                  >
                    <BookOpen size={20} />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Blog</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href="mailto:silentcodinggg@gmail.com"
                    className="p-2 bg-[#2a2a2a] rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all"
                  >
                    <Send size={20} />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  silentcodinggg@gmail.com
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <button
               onClick={() => setIsAboutOpen(true)}
               className="px-4 py-2 bg-[#2a2a2a] rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all text-sm font-medium"
             >
               About
             </button>
          </div>
        </div>
      </header>

      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />

      {loading || !isInitialized ? (
        <>
          <div className="w-full max-w-7xl mx-auto mt-20 mb-12 text-center">
            <h1 className="mb-6 font-bold text-white text-3xl lg:text-5xl" style={{ lineHeight: '1.5' }}>
              <span>Your </span>
              <span className="bg-red-200 text-red-400 px-2">bookmarked dark mode</span>
              <span> and </span>
              <span className="bg-blue-200 text-blue-400 px-2">dark themed websites</span>
              <span> for </span>
              <span className="bg-green-200 text-green-400 px-2">design inspiration</span>
            </h1>
            <div className="space-y-2">
              <div className="bg-gray-600 rounded animate-pulse h-[28px] max-w-[500px] w-full mx-auto"></div>
            </div>
          </div>

          <div className="w-full max-w-[95rem] mx-auto flex flex-col">
            <div className="w-full">
              <div className="flex items-center justify-between mb-6 bg-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <div className="h-5 bg-gray-600 rounded animate-pulse w-12"></div>
                  <div className="h-4 bg-gray-700 rounded animate-pulse w-24"></div>
                </div>
                <div className="w-[36px] h-[36px] bg-gray-700 rounded-full animate-pulse"></div>
              </div>

              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-12 bg-gray-700 rounded animate-pulse"></div>
                      <div className="h-6 bg-gray-600 rounded animate-pulse w-32"></div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 bg-gray-700 rounded-full animate-pulse"></div>
                      <div className="w-9 h-9 bg-gray-700 rounded-full animate-pulse"></div>
                      <div className="w-9 h-9 bg-gray-700 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full max-w-[95rem] mx-auto mt-8 mb-4 text-center">
            <div className="bg-gray-700 rounded-full animate-pulse h-[40px] w-32 mx-auto"></div>
          </div>
        </>
      ) : bookmarkedFrames.length > 0 ? (
        <>
          <div className="w-full max-w-7xl mx-auto mt-20 mb-12 text-center">
            <h1 className="mb-6 font-bold text-white text-3xl lg:text-5xl" style={{ lineHeight: '1.5' }}>
              <span>Your </span>
              <span className="bg-red-200 text-red-400 px-2">bookmarked dark mode</span>
              <span> and </span>
              <span className="bg-blue-200 text-blue-400 px-2">dark themed websites</span>
              <span> for </span>
              <span className="bg-green-200 text-green-400 px-2">design inspiration</span>
            </h1>
            <p className="text-gray-400 text-sm md:text-lg max-w-6xl mx-auto leading-relaxed">
              {bookmarkedFrames.length > 0
                ? `Your personal collection of ${bookmarkedFrames.length} bookmarked dark mode websites for design inspiration`
                : "You haven't bookmarked any websites yet. Go back to the gallery and start collecting your favorite dark mode designs"
              }
            </p>
          </div>

          <div className="w-full max-w-[95rem] mx-auto flex flex-col">
            <div className="w-full">
              <div className="flex items-center justify-between mb-6 bg-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <span className="text-white font-medium">Total:</span>
                  <div className="text-sm text-gray-400">
                    {bookmarkedFrames.length} saved website{bookmarkedFrames.length === 1 ? '' : 's'}
                  </div>
                </div>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button className="bg-[#2a2a2a] rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all w-[36px] h-[36px] flex items-center justify-center">
                      <Trash size={20} />
                    </button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete All Favorites</AlertDialogTitle>
                      <AlertDialogDescription>
                      Are you sure you want to delete all your favorites ?
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={clearAllBookmarks}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>

              <ListView
                frames={bookmarkedFrames.filter(f => initialFrames.some(initial => initial.id === f.id))}
                secondFrames={bookmarkedFrames.filter(f => secondFrames.some(second => second.id === f.id))}
                thirdFrames={bookmarkedFrames.filter(f => thirdFrames.some(third => third.id === f.id))}
                fourthFrames={bookmarkedFrames.filter(f => fourthFrames.some(fourth => fourth.id === f.id))}
              />
            </div>

            <Link
              href="/"
              className="bg-[#2a2a2a] rounded-full text-white/80 hover:bg-[#3a3a3a] transition-all text-sm font-medium inline-block px-5 py-3 mt-8 mb-4 mx-auto"
              >
              Back to Gallery
            </Link>
          </div>
        </>
      ) : (
        <div className="flex flex-col justify-center w-full max-w-7xl mx-auto text-center h-[calc(100vh-100px)]">
          <h1 className="bg-white font-bold mb-6 mx-auto text-3xl md:text-5xl px-2">No bookmarks yet</h1>
          <h2 className="font-bold mb-6 text-white text-3xl lg:text-5xl" style={{ lineHeight: '1.5' }}>
            <span>Your </span>
            <span className="bg-red-200 text-red-400 px-2">bookmarked dark mode</span>
            <span> and </span>
            <span className="bg-blue-200 text-blue-400 px-2">dark themed websites</span>
            <span> for </span>
            <span className="bg-green-200 text-green-400 px-2">design inspiration</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-lg max-w-6xl mx-auto leading-relaxed">
            You haven't bookmarked any websites yet. Go back to the gallery and start collecting your favorite dark mode designs
          </p>
          <div className="max-w-md mx-auto mt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1 px-6 py-3 bg-white text-black/80 font-semibold rounded-full transition-all hover:scales-110"
            >
              <House size={20} />
              Go to homepage
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}