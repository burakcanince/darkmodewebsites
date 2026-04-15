import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { useState } from "react"
import BookmarkButton from "./BookmarkButton"

interface FrameDesktopViewProps {
  frameId: number
  image: string
  href: string
  width?: string | number
  height?: string | number
  className?: string
  mediaSize: number
  showControls?: boolean
  label: string
  siteName: string
  onMediaSizeChange: (value: number) => void
}

export function FrameDesktopView({
  frameId,
  image,
  href,
  width = "100%",
  height = "100%",
  className = "",
  mediaSize,
  showControls = false,
  label,
  siteName,
  onMediaSizeChange
}: FrameDesktopViewProps) {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <Link
      href={href}
      className={`relative ${className} group`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        width,
        height,
        transition: "width 0.3s ease-in-out, height 0.3s ease-in-out",
      }}
    >
      <div className="relative w-full h-full overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 h-full w-full bg-gray-500 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10">
          </div>
        )}

        <Image
          className={`object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          src={image}
          alt={label}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={{
            transform: `scale(${mediaSize})`,
            transformOrigin: "center",
            transition: "transform 0.3s ease-in-out",
          }}
          onLoad={() => setImageLoaded(true)}
        />
      </div>

      <div className="absolute top-2 right-2 opacity-70 group-hover:opacity-100 transition-opacity duration-200">
        <BookmarkButton frameId={frameId} size={18} className="bg-black/60" />
      </div>
      <div className="absolute bottom-2 left-2 flex items-center space-x-2 text-white backdrop-blur-sm p-2 rounded-lg" style={{ background: "rgb(99 99 99 / 30%)" }}>
        <span className="font-semibold capitalize">{siteName}</span>
        <ArrowUpRight
          size={16}
          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>

      {showControls && (
        <div className="absolute bottom-0 left-0 right-0 p-2 bg-black bg-opacity-50 z-10">
          <div className="text-white font-bold mb-2">{label}</div>
          <div className="space-y-2">
            <div>
              <label htmlFor={`media-size-${label}`} className="block text-sm font-medium text-white">
                Media Size: {mediaSize.toFixed(2)}
              </label>
              <Slider
                id={`media-size-${label}`}
                min={0.5}
                max={3}
                step={0.01}
                value={[mediaSize]}
                onValueChange={(value) => onMediaSizeChange(value[0])}
              />
            </div>
          </div>
        </div>
      )}
    </Link>
  )
}
