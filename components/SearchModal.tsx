"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import { Frame } from "../data/data"
import Link from "next/link"
import Image from "next/image"
import { X } from "lucide-react"

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  allFrames: Frame[]
}

export default function SearchModal({ isOpen, onClose, allFrames }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const filteredResults = useMemo(() => {
    const searchTerm = searchQuery.trim().toLowerCase()
    if (!searchTerm) return []

    return allFrames
      .filter(frame => frame.siteName.toLowerCase().includes(searchTerm))
      .slice(0, 8)
  }, [searchQuery, allFrames])

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose()
    }
  }

  const handleClose = () => {
    setSearchQuery("")
    onClose()
  }

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-auto">
        <div className="flex items-center p-4 border-b border-gray-200">
          <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 text-gray-700 placeholder-gray-400 outline-none text-md"
          />
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {searchQuery.trim() && (
          <div className="max-h-96 overflow-y-auto">
            {filteredResults.length > 0 ? (
              <div className="p-2">
                <div className="text-xs text-gray-500 px-3 py-2 font-medium">
                  Websites ({filteredResults.length})
                </div>
                {filteredResults.map((frame) => (
                  <Link
                    key={frame.id}
                    href={frame.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClose}
                    className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Image
                      src={frame.image}
                      alt={frame.siteName}
                      width={32}
                      height={32}
                      className="w-8 h-8 rounded-md mr-3"
                    />
                    <span className="text-gray-700 font-medium">{frame.siteName}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500">
                No results found for &quot;{searchQuery}&quot;
              </div>
            )}
          </div>
        )}

        {!searchQuery.trim() && (
          <div className="p-8 text-center text-gray-500">
            Start typing to search through dark mode websites
          </div>
        )}
      </div>
    </div>
  )
}