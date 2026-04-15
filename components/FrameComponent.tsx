"use client"

import { MobileFrameComponent } from "./FrameMobileView"
import { FrameDesktopView } from "./FrameDesktopView"

interface FrameComponentProps {
  frameId: number
  image: string
  href: string
  width: number | string
  height: number | string
  className?: string
  mediaSize: number
  showControls: boolean
  label: string
  siteName: string
  onMediaSizeChange: (value: number) => void
}

export function FrameComponent({
  frameId,
  image,
  href,
  width,
  height,
  className = "",
  mediaSize,
  showControls,
  label,
  siteName,
  onMediaSizeChange
}: FrameComponentProps) {
  return (
    <>
      <div className="block md:hidden">
        <MobileFrameComponent
          frameId={frameId}
          image={image}
          href={href}
          siteName={siteName}
          label={label}
        />
      </div>

      <div className="h-full hidden md:block">
        <FrameDesktopView
          frameId={frameId}
          image={image}
          href={href}
          width={width}
          height={height}
          className={className}
          mediaSize={mediaSize}
          onMediaSizeChange={onMediaSizeChange}
          showControls={showControls}
          label={label}
          siteName={siteName}
        />
      </div>
    </>
  )
}