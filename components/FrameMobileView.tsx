"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useState } from "react"
import BookmarkButton from "./BookmarkButton"

interface MobileFrameComponentProps {
  frameId: number
  image: string
  href: string
  siteName: string
  label: string
}

export function MobileFrameComponent({ frameId, image, href, siteName, label }: MobileFrameComponentProps) {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <Link
      href={href}
      className="relative block w-full h-48 group mb-4 rounded-lg overflow-hidden"
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="relative w-full h-full">
        {!imageLoaded && (
          <div className="absolute inset-0 h-full w-full bg-gray-400 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10">
          </div>
        )}

        <Image
          className={`object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          src={image}
          alt={label}
          fill
          sizes="100vw"
          priority={false}
          onLoad={() => setImageLoaded(true)}
        />
      </div>

      <div className="absolute top-2 right-2">
        <BookmarkButton frameId={frameId} size={20} className="bg-black/60" />
      </div>

      <div className="absolute bottom-2 left-2 flex items-center space-x-2 text-white backdrop-blur-sm p-2 rounded-lg" style={{ background: "rgb(99 99 99 / 30%)" }}>
        <span className="font-semibold capitalize">{siteName}</span>
        <ArrowUpRight
          size={16}
          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
    </Link>
  )
}