"use client"

import { useState } from 'react'
import { ExternalLink, Hourglass, Bookmark, Send } from 'lucide-react'
import { blogPosts, BlogPost } from './post'
import { useBookmarks } from '../../hooks/useBookmarks'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import Link from 'next/link'
import Image from 'next/image'
import AboutModal from '../../components/AboutModal'

const BlogCard = ({ post }: { post: BlogPost }) => {
  const isClickable = post.url && post.url.length > 0;

  const cardClasses = `group flex items-center gap-4 p-4 rounded-xl transition-all duration-300 border ${
    isClickable
      ? 'bg-white/5 hover:bg-white/10 border-transparent hover:border-white/10 cursor-pointer'
      : 'bg-white/5 hover:bg-white/10 border-transparent'
  }`;

  const innerContent = (
    <>
      <div className="flex-shrink-0 w-16 h-16 bg-zinc-800 rounded-lg overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          width={100}
          height={100}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h2 className="text-white text-sm font-medium truncate">{post.title}</h2>
        <p className={`text-gray-400 text-xs truncate mt-2 ${!isClickable ? 'bg-[#cd5d5d] p-1 inline-block rounded-[4px] text-white' : ''}`}>{post.description}</p>
      </div>
      <div className="flex items-center gap-3">
        {isClickable ? (
          <button
            className="p-2 rounded-full backdrop-blur-sm transition-all duration-200 bg-[#3d3d3d] text-white hover:scale-110"
            style={{ transition: 'all 0.2s ease' }}
          >
            <ExternalLink className="bg-[#3d3d3d] text-white group-hover:text-white transition-colors flex-shrink-0" size={16} />
          </button>
        ) : (
          <button
            className="p-2 rounded-full backdrop-blur-sm transition-all duration-200 bg-[#3d3d3d] text-white hover:scale-110"
            style={{ transition: 'all 0.2s ease' }}
          >
            <Hourglass size={16} />
          </button>
        )}
      </div>
    </>
  );

  if (isClickable) {
    return (
      <Link href={post.url} className={cardClasses}>
        {innerContent}
      </Link>
    );
  }

  return (
    <div className={cardClasses}>
      {innerContent}
    </div>
  );
};

export default function BlogPage() {
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const { bookmarks } = useBookmarks()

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
                <TooltipContent>
                  Favorites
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
        <div className="text-center mb-12">
          <h1 className="mb-6 font-bold text-white text-3xl lg:text-5xl" style={{ lineHeight: '1.5' }}>
            <span className="text-white">Find latests </span>
            <span className="bg-red-200 text-red-400 px-2">blog posts</span>
            <span className="text-white"> on </span>
            <span className="bg-blue-200 text-blue-400 px-2">dark mode design</span>
            <span className="text-white"> and </span>
            <span className="bg-green-200 text-green-400 px-2">web sites</span>
          </h1>
          <p className="text-lg text-gray-400 mt-6 max-w-2xl mx-auto">
            Explore our articles on dark mode, user interface design, and web development trends.
          </p>
        </div>
      </div>

      <div className="w-full max-w-[95rem] mx-auto flex flex-col">
        <div className="flex items-center justify-between mb-6 bg-white/5 rounded-xl p-4">
          <div className="flex items-center gap-2">
            <span className="text-white font-medium">Total:</span>
            <div className="text-sm text-gray-400">
              {blogPosts.length} articles
            </div>
          </div>
        </div>

        <div className="w-full space-y-4 h-full">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <div className="w-full max-w-[95rem] mx-auto mt-8 mb-16 text-center">
          <Link
            href="/"
            className="bg-[#2a2a2a] rounded-full text-white/80 hover:bg-[#3a3a3a] transition-all text-sm font-medium mt-10 px-5 py-3"
            >
            Back to Gallery
          </Link>
        </div>
      </div>
    </div>
  )
}