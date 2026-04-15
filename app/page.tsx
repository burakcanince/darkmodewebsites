"use client"

import { useState } from "react"
import { initialFrames, secondFrames, thirdFrames, fourthFrames } from "../data/data"
import { useBookmarks } from "../hooks/useBookmarks"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { BookOpen, Send, Menu, X, Info, Hourglass, Bookmark, Search } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import DynamicFrameLayout from "../components/DynamicFrameLayout"
import AboutModal from "../components/AboutModal"
import ListView from "../components/ListView"
import SearchModal from "../components/SearchModal"
import Image from "next/image"
import FilterGrid from "@/components/FilterGrid"
import Link from "next/link"

export default function Home() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list")
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const { bookmarks } = useBookmarks()
  const allFrames = [...initialFrames, ...secondFrames, ...thirdFrames, ...fourthFrames]

  return (
    <div className="min-h-screen bg-[#141414] p-5 md:p-8">
      <header className="w-full max-w-[95rem] mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Dark Mode Websites Logo"
                width={32}
                height={32}
                className="w-8 h-8"
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-2 md:gap-4">
            <TooltipProvider>
             <Tooltip>
               <TooltipTrigger asChild>
                 <button
                   onClick={() => setIsSearchOpen(true)}
                   className="p-2 bg-[#2a2a2a] rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all"
                   aria-label="Search websites"
                 >
                  <Search size={20} />
                 </button>
               </TooltipTrigger>
               <TooltipContent>Search</TooltipContent>
             </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href="/favorites"
                    className="p-2 bg-[#2a2a2a] rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all relative"
                  >
                    <Bookmark size={20} />
                    {bookmarks.length > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 bg-white text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {bookmarks.length}
                      </span>
                    )}
                  </Link>
                </TooltipTrigger>
                <TooltipContent>Favorites</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href="/blog"
                    className="p-2 bg-[#2a2a2a] rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all"
                  >
                    <BookOpen size={20} />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>Blog</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href="mailto:silentcodinggg@gmail.com"
                    className="p-2 bg-[#2a2a2a] rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all"
                  >
                    <Send size={20} />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>silentcodinggg@gmail.com</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href="/icons"
                    className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all"
                    style={{
                      background: "linear-gradient(135deg, #2563eb 0%, #5a58ee 50%, #7b76f5 100%)",
                      color: "#fff"
                    }}
                  >
                    <Hourglass size={20} />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>Free Icons</TooltipContent>
              </Tooltip>
              <button
                onClick={() => setIsAboutOpen(true)}
                className="px-4 py-2 bg-[#2a2a2a] rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all text-sm font-medium"
              >
                About
              </button>
            </TooltipProvider>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button className="p-2 bg-[#2a2a2a] rounded-full text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-all">
                  <Menu size={20} />
                </button>
              </SheetTrigger>
              <SheetContent side="bottom" className="bg-[#1f1f1f] border-t border-white/10 rounded-t-2xl h-auto max-h-[80vh] p-0">
                <div className="sticky top-0 bg-[#1f1f1f] border-b border-white/10 p-4 flex justify-between items-center">
                  <h3 className="text-white">Menu</h3>
                  <SheetTrigger asChild>
                    <button className="p-1 rounded-full hover:bg-white/10 transition-colors outline-none">
                      <X size={20} className="text-gray-400" />
                    </button>
                  </SheetTrigger>
                </div>
                <div className="flex flex-col p-4 overflow-y-auto">
                  <button
                    onClick={() => { setIsSearchOpen(true) }}
                    className="flex items-center gap-3 py-3 text-left text-gray-300 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <Search size={20} />
                    <span>Search</span>
                  </button>

                  <Link
                    href="/favorites"
                    className="flex items-center gap-3 py-3 text-left text-gray-300 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <Bookmark size={20} />
                    <div className="flex items-center gap-2">
                      <span>Favorites</span>
                      {bookmarks.length > 0 && (
                        <span className="bg-white text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                          {bookmarks.length}
                        </span>
                      )}
                    </div>
                  </Link>

                  <Link
                    href="/blog"
                    className="flex items-center gap-3 py-3 text-left text-gray-300 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <BookOpen size={20} />
                    <span>Blog</span>
                  </Link>

                  <Link
                    href="mailto:silentcodinggg@gmail.com"
                    className="flex items-center gap-3 py-3 text-left text-gray-300 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <Send size={20} />
                    <span>Submit</span>
                  </Link>

                  <Link
                    href="/icons"
                    className="flex items-center gap-3 py-3 text-left text-gray-300 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <Hourglass size={20} />
                    <span>Icons</span>
                    <span className="text-xs p-1.5 rounded-[4px]" style={{
                      background: "linear-gradient(135deg, #2563eb 0%, #5a58ee 50%, #7b76f5 100%)",
                      color: "#fff",
                    }}>
                     IN PROGRESS
                    </span>
                  </Link>

                  <button
                    onClick={() => { setIsAboutOpen(true) }}
                    className="flex items-center gap-3 py-3 text-left text-gray-300 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <Info size={20} />
                    <span>About</span>
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        allFrames={allFrames}
      />

      <div className="w-full max-w-7xl mx-auto mt-20 mb-8 text-center">
          <h1 className="mb-6 font-bold text-white text-3xl lg:text-5xl" style={{ lineHeight: '1.5' }}>
            <span>Discover the </span>
            <span className="bg-red-200 text-red-400 px-2">best dark mode</span>
            <span> and </span>
            <span className="bg-blue-200 text-blue-400 px-2">dark themed websites</span>
            <span> for modern </span>
            <span className="bg-green-200 text-green-400 px-2">web design inspiration</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-lg max-w-6xl mx-auto leading-relaxed">
            Explore our curated collection of stunning black websites and dark themed designs. From sleek interfaces to elegant user experiences, find the perfect dark mode inspiration for your next project
          </p>
      </div>

      <div className="w-full max-w-[95rem] mx-auto flex flex-col">
          <FilterGrid
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {viewMode === "grid" ? (
            <div className="md:h-[calc(100vh-200px)]">
              <DynamicFrameLayout />
            </div>
          ) : (
            <ListView
              frames={initialFrames}
              secondFrames={secondFrames}
              thirdFrames={thirdFrames}
              fourthFrames={fourthFrames}
            />
          )}
        </div>

        <AboutModal
          isOpen={isAboutOpen}
          onClose={() => setIsAboutOpen(false)}
        />

        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          allFrames={allFrames}
        />
    </div>
  )
}