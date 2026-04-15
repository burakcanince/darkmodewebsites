"use client"

import { useState } from "react"
import { BookOpen, Send, Download } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import Image from "next/image"
import Link from "next/link"
import AboutModal from "../../components/AboutModal"

export default function IconsPage() {
 const [isAboutOpen, setIsAboutOpen] = useState(false)

 const icons = [
    { id: 1, name: 'Icon 1', path: '/assets/icons/icon1.svg' },
    { id: 2, name: 'Icon 2', path: '/assets/icons/icon2.svg' },
    { id: 3, name: 'Icon 3', path: '/assets/icons/icon3.svg' },
    { id: 4, name: 'Icon 4', path: '/assets/icons/icon4.svg' },
    { id: 5, name: 'Icon 5', path: '/assets/icons/icon5.svg' }
  ]

  const handleDownload = async (iconPath: string, iconName: string) => {
    try {
      const response = await fetch(iconPath);
      const svgData = await response.text();

      const blob = new Blob([svgData], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
  
      const link = document.createElement('a');
      link.href = url;
      link.download = `${iconName.toLowerCase().replace(/\s+/g, '-')}.svg`;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      return error
    }
  };

  return (
    <div className="min-h-screen bg-[#141414] p-4 md:p-8">
      <header className="w-full max-w-[95rem] mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Dark Mode Websites Logo"
                width={48}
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
                    <BookOpen className="w-5 h-5" />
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
                    <Send className="w-5 h-5" />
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

      <div className="w-full max-w-6xl mx-auto mt-20 mb-8 text-center">
        <h1 className="font-bold mb-6 text-white text-3xl lg:text-5xl" style={{ lineHeight: '1.5' }}>
          <span>Discover free </span>
          <span className="bg-red-200 text-red-400 px-2">dark mode icons</span>
          <span> and </span>
          <span className="bg-blue-200 text-blue-400 px-2">dark mode svg icons</span>
          <span> for </span>
          <span className="bg-green-200 text-green-400 px-2">design inspiration</span>
        </h1>

        <p className="text-lg text-gray-400 mt-6 max-w-2xl mx-auto">
          Explore our collection of free dark mode icons and SVG icons, perfect for designers and developers looking for inspiration and resources to create modern interfaces
        </p>

        <div className="max-w-md mx-auto mt-8 my-16">
          <Link
            href="/"
            className="bg-[#2a2a2a] rounded-full text-white/80 hover:bg-[#3a3a3a] transition-all text-sm font-medium mt-10 px-5 py-3"
            >
            Back to Homepage
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-5 gap-6 mt-8">
          {icons.map((icon) => (
            <div
              key={icon.id}
              className="bg-[#1a1a1a] rounded-xl p-4 flex flex-col items-center hover:bg-[#222] transition-colors cursor-pointer group"
            >
              <div className="w-full aspect-square bg-[#252525] rounded-lg flex items-center justify-center mb-3 p-4">
                <Image
                  src={icon.path}
                  alt={icon.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-gray-300 text-sm truncate">{icon.name}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDownload(icon.path, icon.name)
                  }}
                  className="text-gray-400 hover:text-white p-1"
                  aria-label={`Download ${icon.name}`}
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}