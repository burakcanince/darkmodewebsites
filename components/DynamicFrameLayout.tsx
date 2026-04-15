"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { FrameComponent } from "./FrameComponent"
import { MobileFrameComponent } from "./FrameMobileView"
import { Slider } from "@/components/ui/slider"
import { Frame, initialFrames, secondFrames, thirdFrames, fourthFrames } from "../data/data"

export default function DynamicFrameLayout() {
  const [frames, setFrames] = useState<Frame[]>(initialFrames)
  const [secondGridFrames, setSecondGridFrames] = useState<Frame[]>(secondFrames)
  const [thirdGridFrames, setThirdGridFrames] = useState<Frame[]>(thirdFrames)
  const [fourthGridFrames, setFourthGridFrames] = useState<Frame[]>(fourthFrames)
  const [hovered, setHovered] = useState<{ row: number; col: number } | null>(null)
  const [secondHovered, setSecondHovered] = useState<{ row: number; col: number } | null>(null)
  const [thirdHovered, setThirdHovered] = useState<{ row: number; col: number } | null>(null)
  const [fourthHovered, setFourthHovered] = useState<{ row: number; col: number } | null>(null)
  const [hoverSize, setHoverSize] = useState(6)
  const [gapSize, setGapSize] = useState(4)
  const [showControls, setShowControls] = useState(false)
  const [cleanInterface, setCleanInterface] = useState(true)

  const getRowSizes = (hoveredState: { row: number; col: number } | null) => {
    if (hoveredState === null) {
      return "4fr 4fr 4fr"
    }
    const { row } = hoveredState
    const nonHoveredSize = (12 - hoverSize) / 2
    return [0, 1, 2].map((r) => (r === row ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(" ")
  }

  const getColSizes = (hoveredState: { row: number; col: number } | null) => {
    if (hoveredState === null) {
      return "4fr 4fr 4fr"
    }
    const { col } = hoveredState
    const nonHoveredSize = (12 - hoverSize) / 2
    return [0, 1, 2].map((c) => (c === col ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(" ")
  }

  const getTransformOrigin = (x: number, y: number) => {
    const vertical = y === 0 ? "top" : y === 4 ? "center" : "bottom"
    const horizontal = x === 0 ? "left" : x === 4 ? "center" : "right"
    return `${vertical} ${horizontal}`
  }

  const updateFrameProperty = (id: number, property: keyof Frame, value: number) => {
    setFrames(frames.map((frame) => (frame.id === id ? { ...frame, [property]: value } : frame)))
  }

  const updateSecondFrameProperty = (id: number, property: keyof Frame, value: number) => {
    setSecondGridFrames(secondGridFrames.map((frame) => (frame.id === id ? { ...frame, [property]: value } : frame)))
  }

  const updateThirdFrameProperty = (id: number, property: keyof Frame, value: number) => {
    setThirdGridFrames(thirdGridFrames.map((frame) => (frame.id === id ? { ...frame, [property]: value } : frame)))
  }

  const updateFourthFrameProperty = (id: number, property: keyof Frame, value: number) => {
    setFourthGridFrames(fourthGridFrames.map((frame) => (frame.id === id ? { ...frame, [property]: value } : frame)))
  }

  return (
    <>
      {/* Mobile Layout */}
      <div className="block md:hidden w-full">
        <div className="space-y-4 mb-8">
          {frames.map((frame) => (
            <MobileFrameComponent
              key={frame.id}
              frameId={frame.id}
              image={frame.image}
              href={frame.link}
              siteName={frame.siteName}
              label={`Frame ${frame.id}`}
            />
          ))}
        </div>

        <div className="space-y-4 mb-8">
          {secondGridFrames.map((frame) => (
            <MobileFrameComponent
              key={frame.id}
              frameId={frame.id}
              image={frame.image}
              href={frame.link}
              siteName={frame.siteName}
              label={`Frame ${frame.id}`}
            />
          ))}
        </div>

        <div className="space-y-4 mb-8">
          {thirdGridFrames.map((frame) => (
            <MobileFrameComponent
              key={frame.id}
              frameId={frame.id}
              image={frame.image}
              href={frame.link}
              siteName={frame.siteName}
              label={`Frame ${frame.id}`}
            />
          ))}
        </div>

        <div className="space-y-4 mb-8">
          {fourthGridFrames.map((frame) => (
            <MobileFrameComponent
              key={frame.id}
              frameId={frame.id}
              image={frame.image}
              href={frame.link}
              siteName={frame.siteName}
              label={`Frame ${frame.id}`}
            />
          ))}
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:block h-full">
        <div className="space-y-4 w-full h-full">
          {!cleanInterface && showControls && (
            <>
              <div className="space-y-2">
                <label htmlFor="hover-size" className="block text-sm font-medium text-gray-200">
                  Hover Size: {hoverSize}
                </label>
                <Slider
                  id="hover-size"
                  min={4}
                  max={8}
                  step={0.1}
                  value={[hoverSize]}
                  onValueChange={(value) => setHoverSize(value[0])}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="gap-size" className="block text-sm font-medium text-gray-200">
                  Gap Size: {gapSize}px
                </label>
                <Slider
                  id="gap-size"
                  min={0}
                  max={20}
                  step={1}
                  value={[gapSize]}
                  onValueChange={(value) => setGapSize(value[0])}
                />
              </div>
            </>
          )}
          
          {/* First Grid */}
          <div
            className="relative w-full h-full"
            style={{
              display: "grid",
              gridTemplateRows: getRowSizes(hovered),
              gridTemplateColumns: getColSizes(hovered),
              gap: `${gapSize}px`,
              transition: "grid-template-rows 0.4s ease, grid-template-columns 0.4s ease",
            }}
          >
            {frames.map((frame) => {
              const row = Math.floor(frame.defaultPos.y / 4)
              const col = Math.floor(frame.defaultPos.x / 4)
              const transformOrigin = getTransformOrigin(frame.defaultPos.x, frame.defaultPos.y)

              return (
                <motion.div
                  key={frame.id}
                  className="relative"
                  style={{
                    transformOrigin,
                    transition: "transform 0.4s ease",
                  }}
                  onMouseEnter={() => setHovered({ row, col })}
                  onMouseLeave={() => setHovered(null)}
                >
                  <FrameComponent
                    frameId={frame.id}
                    image={frame.image}
                    href={frame.link}
                    width="100%"
                    height="100%"
                    className="absolute inset-0"
                    mediaSize={frame.mediaSize}
                    onMediaSizeChange={(value) => updateFrameProperty(frame.id, "mediaSize", value)}
                    showControls={showControls && !cleanInterface}
                    label={`Frame ${frame.id}`}
                    siteName={frame.siteName}
                  />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Second Grid */}
        <div className="space-y-4 w-full h-full">
          <div
            className="relative w-full h-full"
            style={{
              display: "grid",
              gridTemplateRows: getRowSizes(secondHovered),
              gridTemplateColumns: getColSizes(secondHovered),
              gap: `12aha px`,
              transition: "grid-template-rows 0.4s ease, grid-template-columns 0.4s ease",
            }}
          >
            {secondGridFrames.map((frame) => {
              const row = Math.floor(frame.defaultPos.y / 4)
              const col = Math.floor(frame.defaultPos.x / 4)
              const transformOrigin = getTransformOrigin(frame.defaultPos.x, frame.defaultPos.y)

              return (
                <motion.div
                  key={frame.id}
                  className="relative"
                  style={{
                    transformOrigin,
                    transition: "transform 0.4s ease",
                  }}
                  onMouseEnter={() => setSecondHovered({ row, col })}
                  onMouseLeave={() => setSecondHovered(null)}
                >
                  <FrameComponent
                    frameId={frame.id}
                    image={frame.image}
                    href={frame.link}
                    width="100%"
                    height="100%"
                    className="absolute inset-0"
                    mediaSize={frame.mediaSize}
                    onMediaSizeChange={(value) => updateSecondFrameProperty(frame.id, "mediaSize", value)}
                    showControls={showControls && !cleanInterface}
                    label={`Frame ${frame.id}`}
                    siteName={frame.siteName}
                  />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Third Grid */}
        <div className="space-y-4 w-full h-full">
          <div
            className="relative w-full h-full"
            style={{
              display: "grid",
              gridTemplateRows: getRowSizes(thirdHovered),
              gridTemplateColumns: getColSizes(thirdHovered),
              gap: `${gapSize}px`,
              transition: "grid-template-rows 0.4s ease, grid-template-columns 0.4s ease",
            }}
          >
            {thirdGridFrames.map((frame) => {
              const row = Math.floor(frame.defaultPos.y / 4)
              const col = Math.floor(frame.defaultPos.x / 4)
              const transformOrigin = getTransformOrigin(frame.defaultPos.x, frame.defaultPos.y)

              return (
                <motion.div
                  key={frame.id}
                  className="relative"
                  style={{
                    transformOrigin,
                    transition: "transform 0.4s ease",
                  }}
                  onMouseEnter={() => setThirdHovered({ row, col })}
                  onMouseLeave={() => setThirdHovered(null)}
                >
                  <FrameComponent
                    frameId={frame.id}
                    image={frame.image}
                    href={frame.link}
                    width="100%"
                    height="100%"
                    className="absolute inset-0"
                    mediaSize={frame.mediaSize}
                    onMediaSizeChange={(value) => updateThirdFrameProperty(frame.id, "mediaSize", value)}
                    showControls={showControls && !cleanInterface}
                    label={`Frame ${frame.id}`}
                    siteName={frame.siteName}
                  />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Fourth Grid */}
        <div className="space-y-4 w-full h-full">
          <div
            className="relative w-full h-full"
            style={{
              display: "grid",
              gridTemplateRows: getRowSizes(fourthHovered),
              gridTemplateColumns: getColSizes(fourthHovered),
              gap: `${gapSize}px`,
              transition: "grid-template-rows 0.4s ease, grid-template-columns 0.4s ease",
            }}
          >
            {fourthGridFrames.map((frame) => {
              const row = Math.floor(frame.defaultPos.y / 4)
              const col = Math.floor(frame.defaultPos.x / 4)
              const transformOrigin = getTransformOrigin(frame.defaultPos.x, frame.defaultPos.y)

              return (
                <motion.div
                  key={frame.id}
                  className="relative"
                  style={{
                    transformOrigin,
                    transition: "transform 0.4s ease",
                  }}
                  onMouseEnter={() => setFourthHovered({ row, col })}
                  onMouseLeave={() => setFourthHovered(null)}
                >
                  <FrameComponent
                    frameId={frame.id}
                    image={frame.image}
                    href={frame.link}
                    width="100%"
                    height="100%"
                    className="absolute inset-0"
                    mediaSize={frame.mediaSize}
                    onMediaSizeChange={(value) => updateFourthFrameProperty(frame.id, "mediaSize", value)}
                    showControls={showControls && !cleanInterface}
                    label={`Frame ${frame.id}`}
                    siteName={frame.siteName}
                  />
                </motion.div>
              )
            })}
          </div>
        </div>

        <div className="h-8"></div>
      </div>
    </>
  )
}