"use client"

import { Grid3x3, List } from "lucide-react"

interface FilterGridProps {
  viewMode: "grid" | "list"
  onViewModeChange: (mode: "grid" | "list") => void
}

export default function FilterGrid({ viewMode, onViewModeChange }: FilterGridProps) {
  return (
    <>
      <div className="flex flex-col items-center gap-4 w-full mb-8 md:hidden">
        <div className="flex items-center bg-[#2a2a2a] rounded-full p-1 shadow-lg">
          <button
            onClick={() => onViewModeChange("list")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              viewMode === "list"
                ? "bg-[#3a3a3a] text-white shadow-sm"
                : "text-gray-400 hover:text-white hover:bg-[#333333]"
            }`}
          >
            <List size={16} />
            List View
          </button>
          <button
            onClick={() => onViewModeChange("grid")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              viewMode === "grid"
                ? "bg-[#3a3a3a] text-white shadow-sm"
                : "text-gray-400 hover:text-white hover:bg-[#333333]"
            }`}
          >
            <Grid3x3 size={16} />
            Grid View
          </button>
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center mb-16 w-full">
        <div className="flex items-center bg-[#2a2a2a] rounded-full p-1 shadow-lg">
          <button
            onClick={() => onViewModeChange("list")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              viewMode === "list"
                ? "bg-[#3a3a3a] text-white shadow-sm"
                : "text-gray-400 hover:text-white hover:bg-[#333333]"
            }`}
          >
            <List size={16} />
            List View
          </button>
          <button
            onClick={() => onViewModeChange("grid")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              viewMode === "grid"
                ? "bg-[#3a3a3a] text-white shadow-sm"
                : "text-gray-400 hover:text-white hover:bg-[#333333]"
            }`}
          >
            <Grid3x3 size={16} />
            Grid View
          </button>
        </div>
      </div>
    </>
  )
}